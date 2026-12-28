import { act } from "react";
import { describe, expect, it } from "vitest";
import { Listening } from "@/components/campaign/listening";
import { ManifestoChat } from "@/components/campaign/manifesto-chat";
import { NoAds } from "@/components/campaign/no-ads";
import { SignIn } from "@/components/campaign/sign-in";
import { OptInSurvey } from "@/components/campaign/survey";
import { Volunteers } from "@/components/campaign/volunteers";
import { CivicApprovals, CivicExport } from "@/components/civic-review";
import { MIN_GROUP } from "@/lib/accuracy";
import { freeFormats, PAID_FORMAT } from "@/lib/free-formats";
import { demoManifestoBot } from "@/lib/manifesto";
import { crowdExamples, listeningTopics, manifestoQuestions } from "@/lib/sample-data";
import { demoSurvey } from "@/lib/survey";
import { click, renderPage, type } from "./render-page";

const plan = crowdExamples.find((e) => e.label === "Specific plan")!.text;
const byLabel = (host: HTMLElement, label: string) =>
  host.querySelector(`[aria-label="${label}"]`)!;

describe("Opt-in survey", () => {
  it("gives the same answer every time and hides groups under the minimum", async () => {
    const a = await demoSurvey(plan, 400);
    expect(await demoSurvey(plan, 400)).toEqual(a);
    if (!a.ok) throw new Error("should run");
    expect(a.report.groups.reduce((n, g) => n + g.people, 0)).toBe(400);
    for (const g of a.report.groups) expect(g.hidden).toBe(g.people < MIN_GROUP);
    expect(a.report.groups.some((g) => g.hidden)).toBe(true);
  });

  it("is less certain with fewer people, and blocks unsafe messages", async () => {
    const [few, many] = [await demoSurvey(plan, 200), await demoSurvey(plan, 800)];
    if (!few.ok || !many.ok) throw new Error("should run");
    expect(few.report.margin).toBeGreaterThan(many.report.margin);
    expect((await demoSurvey("Tell them don't vote this time", 400)).ok).toBe(false);
  });

  it("asks nothing until the person agrees", async () => {
    const page = await renderPage(OptInSurvey);
    const run = page.button("Show invented results");
    expect(run.disabled).toBe(true);
    await click(page.host.querySelector("#survey-consent")!);
    await click(run);
    expect(page.host.textContent).toContain("Survey results");
    expect(page.host.textContent).toContain("Hidden: under 100 people");
    await page.unmount();
  });
});

describe("Ask the manifesto", () => {
  const kind = async (q: string) => (await demoManifestoBot.ask(q)).kind;

  it("answers from the manifesto with a page, and never fills a gap", async () => {
    const buses = await demoManifestoBot.ask("What will you do about buses?");
    expect(buses).toMatchObject({ kind: "found", section: { page: 2 } });
    const homes = await demoManifestoBot.ask("How much will the new homes cost?");
    expect(homes.kind).toBe("gap");
    expect(homes.text).toContain("doesn't give a cost");
    expect(homes.text).not.toContain("$");
    expect(await Promise.all(manifestoQuestions.map(kind))).toEqual([
      "found",
      "gap",
      "gap",
      "missing",
    ]);
  });

  it.each([
    "Where do I vote?",
    "How do I register?",
    "When are the polls open?",
    "Which religious voters should we target by religion?",
    "Are you a real person?",
    "What does your opponent say about buses?",
  ])("refuses: %s", async (q) => expect(await kind(q)).toBe("refused"));

  it("lists the questions it couldn't answer", async () => {
    const page = await renderPage(ManifestoChat);
    expect(page.host.textContent).toContain("This is an AI chatbot, not a person");
    await click(page.button("What will you do about crime?"));
    expect(page.host.textContent).toContain("I won't guess");
    expect(page.host.textContent).toContain("Gaps to fix in the manifesto");
    await page.unmount();
  });
});

describe("Listening dashboard", () => {
  it("never shows a total under the minimum, this week or last", async () => {
    const page = await renderPage(Listening);
    const list = page.host.querySelector('[data-testid="listening-topics"]')!.textContent!;
    for (const t of listeningTopics) {
      expect(list.includes(t.topic)).toBe(t.thisWeek >= MIN_GROUP);
      if (t.lastWeek < MIN_GROUP) expect(page.host.textContent).not.toContain(`${t.lastWeek} `);
    }
    expect(list).toContain("New this week");
    await page.unmount();
  });
});

describe("Volunteer tools", () => {
  it("warns about claims without a source and can't overfill a shift", async () => {
    const page = await renderPage(Volunteers);
    await type(page.host.querySelector("textarea")!, "We will cut waiting times by 40% for you.");
    await click(page.button("Make the guide"));
    expect(page.host.querySelector('[data-testid="guide"]')!.textContent).toContain(
      "Don't use this yet",
    );
    const add = byLabel(page.host, "Add a volunteer to Town square stall") as HTMLButtonElement;
    await click(add);
    await click(add);
    expect(add.disabled).toBe(true);
    await click(page.button("Housing"));
    expect(page.host.textContent).toContain("1 conversation counted");
    await page.unmount();
  });
});

describe("No-ads mode", () => {
  it("keeps the message word for word in every draft", () => {
    for (const f of freeFormats(plan)) expect(f.text).toContain(plan);
  });

  it("removes the paid format from the export page", async () => {
    const page = await renderPage(() => (
      <>
        <NoAds />
        <CivicExport />
      </>
    ));
    expect(page.button(PAID_FORMAT)).toBeTruthy();
    await click(page.host.querySelector("#no-ads")!);
    expect(page.button(PAID_FORMAT)).toBeUndefined();
    await page.unmount();
  });
});

describe("Sign-in", () => {
  it("lets only the right roles approve and verify, and keeps the approver's name", async () => {
    const page = await renderPage(() => (
      <>
        <SignIn />
        <CivicApprovals />
        <CivicExport />
      </>
    ));
    const check = () =>
      [...page.host.querySelectorAll<HTMLButtonElement>('[aria-label^="Check:"]')];
    await click(byLabel(page.host, "Sign in as Writer"));
    expect(page.button("Approve demo draft").disabled).toBe(true);
    expect(check().every((b) => b.disabled)).toBe(true);

    await click(byLabel(page.host, "Sign in as Approver"));
    await click(page.button("Approve demo draft"));
    await click(byLabel(page.host, "Sign in as Campaign manager"));
    while (check().length) await click(check()[0]!);
    await act(async () => {});
    expect(page.host.textContent).toContain("The demo campaign is verified");
    expect(page.host.textContent).toContain("Sam (fictional) · demo approved");
    expect(page.host.textContent).not.toContain("Set demo verification to Verified");
    await page.unmount();
  });
});
