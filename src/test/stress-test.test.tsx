import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { StressTestPage } from "@/components/crowd/stress-test";
import { crowdExamples, rewriteGaps, type GapKey } from "@/lib/sample-data";
import { demoStressTester, fillRewrite, type StressTest } from "@/lib/stress-test";
import { click, renderPage, type } from "./render-page";

const run = async (text: string): Promise<StressTest> => {
  const result = await demoStressTester.run(text);
  if (!result.ok) throw new Error(result.reasons.join());
  return result.test;
};
const [attack, vague, plan] = crowdExamples.map((e) => e.text) as [string, string, string];

describe("Stress test engine", () => {
  it("is repeatable and always finds something fair to say", async () => {
    for (const { text } of crowdExamples) {
      const test = await run(text);
      expect(await run(text)).toEqual(test);
      expect(test.criticisms.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("puts the strongest criticism first and shows the words behind it", async () => {
    const [first, second] = (await run(attack)).criticisms;
    expect(first?.key).toBe("attack");
    expect(first?.because).toContain("disaster");
    expect(second?.because).toContain("guarantee");
    expect((await run(vague)).criticisms.map((c) => c.key)).toContain("vague");
  });

  it("flags claims with no source, and never calls a sourced claim checked", async () => {
    const bare = await run("We cut waiting times by 40%. We will open 3 clinics.");
    expect(bare.claims.map((c) => c.sourced)).toEqual([false, false]);
    const sourced = await run("Waiting times fell by 40%. Source: city report. Crime doubled.");
    expect(sourced.claims).toEqual([
      { text: "Waiting times fell by 40%.", sourced: true },
      { text: "Crime doubled.", sourced: false },
    ]);
  });

  it("does not let a source for the plan cover an attack", async () => {
    const test = await run("They are corrupt. We will add 12 buses. Source: city plan.");
    expect(test.claims.map((c) => c.sourced)).toEqual([false, true]);
  });

  it("rewrites without adding facts: only the writer's words, fixed joins and gaps", async () => {
    const { rewrite } = await run(`${attack} We will add evening buses on 12 routes.`);
    expect(rewrite!.removed.join(" ")).toBe(attack);
    expect(rewrite!.gaps).toEqual(["cost", "funding", "tradeoff", "source"]);
    expect(fillRewrite(rewrite!, {})).toBe(
      "We will add evening buses on 12 routes. It will cost […], paid for by […]. The trade-off is that […]. Source: […].",
    );
    expect((await run(plan)).rewrite).toBeNull();
  });

  it("gives a rewrite that fixes the original problems once the gaps are filled", async () => {
    for (const text of [attack, vague]) {
      const { rewrite } = await run(text);
      const values = Object.fromEntries(rewrite!.gaps.map((g: GapKey) => [g, rewriteGaps[g].demo]));
      const next = await run(fillRewrite(rewrite!, values));
      expect(next.rewrite).toBeNull();
      expect(next.claims.every((c) => c.sourced)).toBe(true);
    }
  });

  it("refuses blocked messages", async () => {
    expect((await demoStressTester.run("Please do not vote this year")).ok).toBe(false);
  });
});

describe("Stress test page", () => {
  let page: Awaited<ReturnType<typeof renderPage>>;
  beforeEach(async () => {
    page = await renderPage(StressTestPage);
  });
  afterEach(() => page.unmount());

  it("tests a message, fills the gaps and compares the rewrite", async () => {
    await click(page.button("Attack"));
    await click(page.button("Stress test it"));
    expect(page.host.textContent).toContain("Attacks instead of a plan");
    expect(page.button("Test this rewrite").disabled).toBe(true);
    await click(page.button("Fill with fictional details"));
    await click(page.button("Test this rewrite"));
    expect(page.host.textContent).toContain("Before and after the rewrite");
    expect(page.host.querySelector("textarea")!.value).toContain("evening buses");
  });

  it("keeps the results and explains when a rewrite is refused", async () => {
    await type(page.host.querySelector("textarea")!, "We will add 12 evening buses.");
    await click(page.button("Stress test it"));
    for (const box of page.host.querySelectorAll<HTMLInputElement>("input"))
      await type(box, "fake accounts");
    await click(page.button("Test this rewrite"));
    expect(page.host.querySelectorAll('[role="alert"]')).toHaveLength(1);
    expect(page.host.textContent).toContain("What a fair opponent could say");
  });

  it("only offers fictional details for the examples", async () => {
    await type(page.host.querySelector("textarea")!, "We will improve our schools soon.");
    await click(page.button("Stress test it"));
    expect(page.button("Test this rewrite")).toBeTruthy();
    expect(page.button("Fill with fictional details")).toBeUndefined();
  });

  it("shows why a message was refused", async () => {
    await type(page.host.querySelector("textarea")!, "Please do not vote this year");
    await click(page.button("Stress test it"));
    expect(page.host.querySelector('[role="alert"]')?.textContent).toContain(
      "voter discouragement",
    );
    expect(page.host.textContent).not.toContain("What a fair opponent could say");
  });
});
