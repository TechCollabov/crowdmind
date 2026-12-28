import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { MessageHeatmap } from "@/components/crowd/message-heatmap";
import { click, renderPage, type } from "./render-page";

let page: Awaited<ReturnType<typeof renderPage>>;
let host: HTMLDivElement;
beforeEach(async () => {
  page = await renderPage(MessageHeatmap);
  host = page.host;
});
afterEach(() => page.unmount());
const button = (name: string) => page.button(name);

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

  it("compares three swing states and says the differences are chance", async () => {
    await click(button("Compare messages"));
    expect(host.textContent).not.toContain("no state data");
    await click(button("Swing state"));
    for (const state of ["Pennsylvania", "Wisconsin", "Georgia"])
      expect(host.textContent).toContain(state);
    expect(host.textContent).toContain("no state data");
  });
});
