import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { MessageHeatmap } from "@/components/crowd/message-heatmap";
import { DemoProvider } from "@/components/demo-state";

let host: HTMLDivElement;
let root: Root;
beforeAll(() => {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  Element.prototype.scrollIntoView = () => {}; // jsdom has no layout
});
beforeEach(async () => {
  host = document.body.appendChild(document.createElement("div"));
  root = createRoot(host);
  await act(async () =>
    root.render(
      <DemoProvider>
        <MessageHeatmap />
      </DemoProvider>,
    ),
  );
});
afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
});
const button = (name: string) =>
  [...host.querySelectorAll("button")].find((b) => b.textContent?.trim() === name)!;
const click = (el: Element) =>
  act(async () => {
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  });
const type = (box: HTMLTextAreaElement, text: string) =>
  act(async () => {
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!.call(box, text);
    box.dispatchEvent(new Event("input", { bubbles: true }));
  });

describe("Message heatmap page", () => {
  it("compares messages across groups and regroups them", async () => {
    await click(button("Compare messages"));
    expect(host.querySelectorAll("tbody tr")).toHaveLength(3);
    expect(host.querySelectorAll("tbody tr:first-child td")).toHaveLength(6);
    await click(button("Area"));
    expect(host.querySelector("thead")?.textContent).toContain("Rural");
    expect(host.querySelectorAll("tbody tr:first-child td")).toHaveLength(5);
  });

  it("allows five messages at most", async () => {
    await click(button("Add message"));
    await click(button("Add message"));
    expect(host.querySelectorAll("textarea")).toHaveLength(5);
    expect(button("Add message").disabled).toBe(true);
  });

  it("marks unclear results and leaves out blocked messages", async () => {
    const boxes = host.querySelectorAll("textarea");
    await type(boxes[0]!, "Please do not vote this year");
    await type(boxes[1]!, "I support longer library hours because people work late.");
    await click(button("Compare messages"));
    expect(host.textContent).toContain("Message 1 wasn't run.");
    expect(host.querySelectorAll("tbody tr")).toHaveLength(2);
    expect(host.querySelector("tbody")?.textContent).toContain("No clear effect");
  });

  it("clears old results when a message changes", async () => {
    await click(button("Compare messages"));
    await type(host.querySelector("textarea")!, "A different message about schools");
    expect(host.querySelector("table")).toBeNull();
  });
});
