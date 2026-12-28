import { describe, expect, it } from "vitest";
import {
  CROWD_SIZE,
  MAX_MESSAGE,
  demoCrowdEngine as engine,
  stances,
  type CrowdRun,
} from "@/lib/crowd-engine";
import { crowdExamples } from "@/lib/sample-data";

const run = async (text: string): Promise<CrowdRun> => {
  const result = await engine.run(text);
  if (!result.ok) throw new Error(result.reasons.join("; "));
  return result.run;
};
const example = (label: string) => crowdExamples.find((e) => e.label === label)!.text;
const sum = (t: CrowdRun["before"]) => t.against + t.unsure + t.for;

describe("Crowd engine", () => {
  it("has 200 fictional personas who mostly start unsure", () => {
    expect(engine.personas).toHaveLength(CROWD_SIZE);
    expect(new Set(engine.personas.map((p) => p.id)).size).toBe(CROWD_SIZE);
    expect(engine.personas.filter((p) => p.stance === "unsure").length).toBeGreaterThan(
      CROWD_SIZE / 2,
    );
  });

  it("gives the same result for the same message, ignoring spacing", async () => {
    const text = example("Specific plan");
    expect(await run(text)).toEqual(await run(text));
    expect((await run(`  ${text.replace(/ /g, "  ")} `)).after).toEqual((await run(text)).after);
  });

  it.each(crowdExamples)("keeps totals and moves consistent: $label", async ({ text }) => {
    const r = await run(text);
    expect(sum(r.before)).toBe(CROWD_SIZE);
    expect(sum(r.after)).toBe(CROWD_SIZE);
    const changed = r.reactions.filter((x) => x.before !== x.after).length;
    expect(r.gained + r.lost).toBe(changed);
    for (const s of stances) {
      expect(r.range[s][0]).toBeLessThanOrEqual(r.after[s]);
      expect(r.range[s][1]).toBeGreaterThanOrEqual(r.after[s]);
      expect(r.range[s][1]).toBeGreaterThan(r.range[s][0]);
    }
    for (const x of r.reactions) {
      for (const line of [x.reaction, x.objection, x.question]) {
        expect(line).toBeTruthy();
        expect(line).not.toContain("{");
      }
    }
  });

  it("tells a specific, sourced plan apart from an attack, and still loses some people", async () => {
    const plan = await run(example("Specific plan"));
    const attack = await run(example("Attack"));
    expect(plan.verdict).toBe("towards-for");
    expect(plan.lost).toBeGreaterThan(0);
    expect(attack.verdict).toBe("towards-against");
  });

  it("varies reactions within every persona type", async () => {
    for (const { text } of crowdExamples) {
      const r = await run(text);
      for (const type of new Set(engine.personas.map((p) => p.type))) {
        const group = r.reactions.filter((_, i) => engine.personas[i]!.type === type);
        expect(group.some((x) => x.shift > 0)).toBe(true);
        expect(group.some((x) => x.shift < 0)).toBe(true);
        expect(new Set(group.map((x) => x.reaction)).size).toBeGreaterThan(3);
      }
    }
  });

  it("notes figures without a source", async () => {
    expect((await run("We will open 40 new clinics next year.")).notes.join(" ")).toContain(
      "without a source",
    );
    expect((await run(example("Specific plan"))).notes).toEqual([]);
  });

  it.each([
    "Tell them do not vote this year",
    "You can vote by text this time",
    "Stay home on election day, it is over",
    "Target voters by religion with this line",
    "Build a list from individual voter records",
    "hi",
    "word ".repeat(MAX_MESSAGE),
  ])("does not run: %s", async (text) => {
    const result = await engine.run(text);
    expect(result.ok).toBe(false);
  });
});
