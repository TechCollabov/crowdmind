import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LearningLoop } from "@/components/crowd/learning-loop";
import {
  MIN_CHECKS,
  STEADY_ERROR,
  collected,
  keptAside,
  learn,
  learningSteps,
} from "@/lib/learning";
import { click, renderPage } from "./render-page";

const first = learningSteps[0]!;
const end = learningSteps.at(-1)!;

describe("Learning", () => {
  it("changes nothing before the first survey", () => {
    expect(first.after).toBe(first.before);
    expect(first.topics.some((t) => t.steady)).toBe(false);
  });

  it("finds a steady lean and removes it", () => {
    const rows = Array.from({ length: 40 }, () => ({
      topic: "A",
      style: "B",
      simulated: 60,
      survey: 50,
    }));
    expect(learn(rows)({ topic: "A", style: "B", simulated: 70 })).toBeCloseTo(60, 0);
    expect(learn(rows)({ topic: "New", style: "New", simulated: 70 })).toBe(70);
  });

  it("is measured on surveys the correction never sees", () => {
    expect(keptAside.some((s) => collected.includes(s))).toBe(false);
    expect(end.after).toBeLessThan(end.before);
    expect(end.after).toBeGreaterThan(3);
  });

  it("still sends the unpredictable topic to real people", () => {
    for (const t of end.topics)
      expect(t.steady).toBe(t.checks >= MIN_CHECKS && t.error <= STEADY_ERROR);
    expect(end.topics.filter((t) => !t.steady).map((t) => t.topic)).toEqual(["Environment"]);
  });
});

describe("Learning page", () => {
  let page: Awaited<ReturnType<typeof renderPage>>;
  beforeEach(async () => {
    page = await renderPage(LearningLoop);
  });
  afterEach(() => page.unmount());

  it("adds surveys, always shows the worst miss, and starts again", async () => {
    const text = () => page.host.textContent;
    expect(text()).toContain("0 of 6");
    await click(page.button("Add 6 surveys"));
    expect(page.host.querySelector('[role="status"]')?.textContent).toContain("6 of 60");
    await click(page.button("Add all"));
    expect(text()).toContain("5 of 6");
    expect(text()).toContain("Biggest miss right now");
    expect(page.button("Add all").disabled).toBe(true);
    await click(page.button("Start again"));
    expect(text()).toContain("0 of 6");
  });

  it("says the surveys are invented", () => {
    expect(page.host.textContent).toContain("no survey has been run");
  });
});
