import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { LiveCrowd } from "@/components/crowd/live-crowd";
import { DemoProvider } from "@/components/demo-state";

let host: HTMLDivElement;
let root: Root;
beforeAll(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  Element.prototype.scrollIntoView = () => {}; // jsdom has no layout
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});
beforeEach(async () => {
  host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
  await act(async () =>
    root.render(
      <DemoProvider>
        <LiveCrowd />
      </DemoProvider>,
    ),
  );
});
afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
});
const people = () => [
  ...host.querySelectorAll<HTMLButtonElement>('button[aria-label^="Persona "]'),
];
const click = (el: Element) =>
  act(async () => {
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  });
const button = (name: string) =>
  [...host.querySelectorAll("button")].find((b) => b.textContent === name)!;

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
    const box = host.querySelector("textarea")!;
    await act(async () => {
      Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(
        box,
        "Please do not vote this year",
      );
      box.dispatchEvent(new Event("input", { bubbles: true }));
    });
    await click(button("Show the reaction"));
    expect(host.querySelector('[role="alert"]')?.textContent).toContain("voter discouragement");
    expect(host.textContent).not.toContain("People lost");
  });
});
