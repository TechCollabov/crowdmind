import { act } from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { LiveCrowd } from "@/components/crowd/live-crowd";
import { click, renderPage, type } from "./render-page";

let page: Awaited<ReturnType<typeof renderPage>>;
let host: HTMLDivElement;
beforeEach(async () => {
  page = await renderPage(LiveCrowd);
  host = page.host;
});
afterEach(() => page.unmount());
const button = (name: string) => page.button(name);
const people = () => [
  ...host.querySelectorAll<HTMLButtonElement>('button[aria-label^="Persona "]'),
];

describe("Live crowd page", () => {
  it("runs a message and explains one persona", async () => {
    expect(people()).toHaveLength(200);
    await click(button("Specific plan"));
    await click(button("Show the reaction"));
    expect(host.textContent).toContain("People lost");
    expect(host.querySelectorAll("tbody tr")).toHaveLength(3);
    await click(people()[0]!);
    for (const label of ["Reaction", "Objection", "Question", "Trust in this message"])
      expect(host.textContent).toContain(label);
  });

  it("answers questions about the message, and starts fresh for another voter", async () => {
    await click(people()[0]!);
    expect(host.querySelector('[role="log"]')).toBeNull();
    await click(button("Specific plan"));
    await click(button("Show the reaction"));
    expect(host.textContent).toContain("Scripted demo answers");
    await click(button("What would change your mind?"));
    const log = () => host.querySelector('[role="log"]')!;
    expect(log().querySelectorAll("p")).toHaveLength(2);
    await click(people().find((b) => b.getAttribute("aria-pressed") === "false")!);
    expect(log().querySelectorAll("p")).toHaveLength(0);
  });

  it("offers someone who moved, and the next step", async () => {
    await click(button("Attack"));
    await click(button("Show the reaction"));
    await click(button("Meet someone who moved"));
    const chosen = people().filter((b) => b.getAttribute("aria-pressed") === "true");
    expect(chosen).toHaveLength(1);
    expect(chosen[0]!.getAttribute("aria-label")).toMatch(/Against, moved from/);
    expect(host.querySelector('a[href="/app/stress-test"]')).not.toBeNull();
    expect(host.querySelector('a[href="/app/performance"]')).not.toBeNull();
  });

  it("has one tab stop and moves with the arrow keys", async () => {
    const stops = people().filter((b) => b.tabIndex === 0);
    expect(stops).toHaveLength(1);
    await act(async () => {
      stops[0]!.focus();
      stops[0]!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
    });
    expect(document.activeElement).not.toBe(stops[0]);
    expect(people()).toContain(document.activeElement);
  });

  it("refuses a blocked message without showing results", async () => {
    await type(host.querySelector("textarea")!, "Please do not vote this year");
    await click(button("Show the reaction"));
    expect(host.querySelector('[role="alert"]')?.textContent).toContain("voter discouragement");
    expect(host.textContent).not.toContain("People lost");
  });
});
