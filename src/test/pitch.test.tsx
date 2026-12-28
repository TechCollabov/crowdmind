import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { advocacyMarket, sam, som, tam } from "@/lib/market";
import { slides, useOfFunds } from "@/components/pitch/slides";

const html = (title: string) => {
  const i = slides.findIndex((s) => s.title === title);
  return renderToStaticMarkup(<>{slides[i]!.render(i + 1)}</>);
};

describe("Pitch deck", () => {
  it("renders every slide with its own title", () => {
    expect(new Set(slides.map((s) => s.title)).size).toBe(slides.length);
    for (const s of slides) expect(html(s.title)).toContain("CrowdMind");
  });

  it("says what isn't built yet next to the competition and edge claims", () => {
    expect(html("Competition")).toContain("Real AI and surveys come next");
    expect(html("Our edge")).toContain("invented surveys");
    expect(html("Our edge")).toContain("Pew Research Center");
  });

  it("labels the learning chart as invented on the slide itself", () => {
    const slide = html("Learning from surveys");
    expect(slide).toContain("DEMO DATA");
    expect(slide).toContain("Invented surveys, no AI.");
    expect(slide).toContain("Environment stays on");
  });

  it("shows a use of funds that adds up to 100%", () => {
    expect(useOfFunds.reduce((sum, [, share]) => sum + share, 0)).toBe(100);
    expect(html("Team and plan")).toContain("35%");
    expect(html("Team and plan")).toContain("Subrahmanya");
  });

  it("marks market sizes as estimates and prices as proposed", () => {
    expect(html("Market")).toContain("Our estimates");
    expect(html("Market")).toContain("not a forecast");
    expect(html("Market")).toContain("Not counted above");
    expect(html("Business model")).toContain("Proposed prices");
    expect([tam, sam, som].map((n) => Math.round(n / 1e5) / 10)).toEqual([1940, 92.6, 1.8]);
    expect(html("Market")).toContain("$1.9B");
    expect(html("Market")).toContain("$93M");
    expect(Math.round(advocacyMarket / 1e6)).toBe(64);
    expect(html("Market")).toContain("2,100");
  });

  it("calls the wider tools mock-ups on their own slide", () => {
    expect(html("Beyond the message test")).toContain("mock-ups with demo data");
  });

  it("has no blanks left and doesn't advertise a raise on the public deck", () => {
    for (const { title } of slides) expect(html(title)).not.toMatch(/replace]|\braising\b|\bthis raise\b/i);
  });

  it("says plainly that there are no pilots or revenue yet", () => {
    expect(html("Traction and roadmap")).toContain("Not yet: pilots, revenue or real AI");
    expect(html("Traction and roadmap")).not.toContain("replace]");
  });
});
