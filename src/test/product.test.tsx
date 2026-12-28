import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { slides } from "@/components/pitch/slides";
import { demoCrowdEngine } from "@/lib/crowd-engine";
import { audiences, crowdStory, loop, plans, tools } from "@/lib/product";
import { crowdExamples, rewriteGaps, type GapKey } from "@/lib/sample-data";
import { demoStressTester, fillRewrite } from "@/lib/stress-test";

const deck = slides.map((s, i) => renderToStaticMarkup(<>{s.render(i + 1)}</>)).join(" ");
const crowd = async (message: string) => {
  const result = await demoCrowdEngine.run(message);
  if (!result.ok) throw new Error(result.reasons.join());
  return result.run;
};

describe("The demo and the pitch deck match", () => {
  it("shows every step, tool, plan and later audience in the deck", () => {
    const text = deck.replaceAll("&#x27;", "'").toLowerCase();
    for (const { step } of loop) expect(text).toContain(step.toLowerCase());
    for (const t of tools) expect(text).toContain(t.text.toLowerCase());
    for (const p of plans) expect(text).toContain(`$${p.price.toLocaleString("en-US")}`);
    for (const a of audiences.slice(1)) expect(text).toContain(a.name.toLowerCase());
  });

  it("quotes the crowd results the demo really gives", async () => {
    const attack = crowdExamples.find((e) => e.label === "Attack")!.text;
    const stress = await demoStressTester.run(attack);
    if (!stress.ok || !stress.test.rewrite) throw new Error("no rewrite");
    const fills = Object.fromEntries(
      Object.entries(rewriteGaps).map(([key, gap]) => [key, gap.demo]),
    ) as Record<GapKey, string>;
    const [before, after] = [await crowd(attack), await crowd(fillRewrite(stress.test.rewrite, fills))];
    expect(before).toMatchObject({ gained: crowdStory.before.gained, lost: crowdStory.before.lost });
    expect(after).toMatchObject({ gained: crowdStory.after.gained, lost: crowdStory.after.lost });
  });

  it("can run every audience's example message", async () => {
    for (const a of audiences) expect((await crowd(a.example)).topic).not.toBeNull();
  });
});
