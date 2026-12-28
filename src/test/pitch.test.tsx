import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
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
    expect(html("Team and the ask")).toContain("35%");
  });
});
