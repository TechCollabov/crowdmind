import { act } from "react";
import { describe, expect, it } from "vitest";
import { LiveCrowd } from "@/components/crowd/live-crowd";
import { StressTestPage } from "@/components/crowd/stress-test";
import { useDemo } from "@/components/demo-state";
import { crowdExamples } from "@/lib/sample-data";
import { useState } from "react";
import { click, renderPage } from "./render-page";

const attack = crowdExamples.find((e) => e.label === "Attack")!.text;
const pages = { crowd: LiveCrowd, stress: StressTestPage };

describe("Carrying a message to the next page", () => {
  it.each([
    ["crowd", "People lost"],
    ["stress", "What a fair opponent could say"],
  ] as const)("runs it once on arrival at the %s page", async (name, result) => {
    const Page = pages[name];
    const Flow = () => {
      const { handOff, events } = useDemo();
      const [open, setOpen] = useState(false);
      const go = () => {
        handOff(attack);
        setOpen(true);
      };
      return (
        <>
          <output>{events.length}</output>
          {open ? <Page /> : <button onClick={go}>Go</button>}
        </>
      );
    };
    const page = await renderPage(Flow);
    const count = () => Number(page.host.querySelector("output")!.textContent);
    const start = count();
    await click(page.button("Go"));
    expect(page.host.textContent).not.toContain(result);
    await act(() => new Promise((r) => setTimeout(r, 1500)));
    expect(page.host.textContent).toContain(result);
    expect(count()).toBe(start + 1);
    await page.unmount();
  });
});
