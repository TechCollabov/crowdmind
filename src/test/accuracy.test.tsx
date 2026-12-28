import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { PredictionVsReality } from "@/components/crowd/prediction-vs-reality";
import { MIN_GROUP, compareResults, errorBy, summarise } from "@/lib/accuracy";
import { surveyChecks } from "@/lib/sample-data";
import { click, renderPage } from "./render-page";

const row = (simulated: number, survey: number, people = 200, topic = "A", group = "City") => ({
  topic,
  group,
  simulated,
  survey,
  people,
});

describe("Accuracy", () => {
  it("averages gap sizes, so high and low misses don't cancel out", () => {
    const { checks } = compareResults([row(60, 40), row(40, 60)]);
    expect(summarise("All", checks)).toMatchObject({
      averageError: 20,
      misses: 2,
      tooHigh: 1,
      tooLow: 1,
    });
  });

  it("counts a miss only outside the simulated range", () => {
    const { checks } = compareResults([row(50, 40), row(50, 39), row(50, 61)]);
    expect(checks.map((c) => c.miss)).toEqual([false, true, true]);
  });

  it("hides groups under the minimum size and leaves them out of averages", () => {
    const { checks, hidden } = compareResults([row(50, 45, MIN_GROUP), row(90, 10, MIN_GROUP - 1)]);
    expect(checks).toHaveLength(1);
    expect(hidden).toHaveLength(1);
    expect(summarise("All", checks).averageError).toBe(5);
  });

  it("gives a rough sampling margin", () => {
    expect(compareResults([row(50, 50, 100)]).checks[0]?.margin).toBe(10);
  });

  it("splits errors by topic and group, worst first", () => {
    const { checks } = compareResults([row(50, 48), row(50, 30, 200, "B", "Rural")]);
    expect(errorBy("topic", checks).map((e) => [e.label, e.averageError])).toEqual([
      ["B", 20],
      ["A", 2],
    ]);
    expect(errorBy("group", checks)[0]?.label).toBe("Rural");
    expect(summarise("None", []).averageError).toBe(0);
  });
});

describe("Prediction vs reality page", () => {
  let page: Awaited<ReturnType<typeof renderPage>>;
  beforeEach(async () => {
    page = await renderPage(PredictionVsReality);
  });
  afterEach(() => page.unmount());
  const rows = () => [...page.host.querySelectorAll('[data-testid="checks"] li')];

  it("always shows every miss, however it is sorted", async () => {
    const { checks, hidden } = compareResults(surveyChecks);
    const misses = checks.filter((c) => c.miss).length;
    expect(misses).toBeGreaterThan(0);
    expect(hidden.length).toBeGreaterThan(0);
    for (const sort of ["Topic", "Group", "Biggest gap"]) {
      await click(page.button(sort));
      expect(rows()).toHaveLength(checks.length);
      expect(rows().filter((r) => r.textContent?.includes("Miss:"))).toHaveLength(misses);
    }
    expect(rows()[0]?.textContent).toContain("Miss:");
  });

  it("says the data is invented and never shows a hidden group's result", () => {
    expect(page.host.textContent).toContain("No survey has been run");
    expect(page.host.textContent).toContain("Not shown: Housing, rural");
    expect(rows().some((r) => r.textContent?.includes("64 people"))).toBe(false);
  });
});
