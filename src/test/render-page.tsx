import { act, type ComponentType } from "react";
import { createRoot, type Root } from "react-dom/client";
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRouter,
} from "@tanstack/react-router";
import { DemoProvider } from "@/components/demo-state";

/** Mounts one page with the providers it needs. jsdom has no layout, so those APIs are stubbed. */
export async function renderPage(Page: ComponentType) {
  Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.scrollIntoView = () => {};
  window.scrollTo = () => {};
  const router = createRouter({
    routeTree: createRootRoute({
      component: () => (
        <DemoProvider>
          <Page />
        </DemoProvider>
      ),
    }),
    history: createMemoryHistory(),
  });
  await router.load();
  const host = document.body.appendChild(document.createElement("div"));
  const root: Root = createRoot(host);
  // The test router is deliberately smaller than the app's registered one.
  await act(async () => root.render(<RouterProvider router={router as never} />));
  return {
    host,
    unmount: async () => {
      await act(async () => root.unmount());
      host.remove();
    },
    button: (name: string) =>
      [...host.querySelectorAll("button")].find((b) => b.textContent?.trim() === name)!,
  };
}
export const click = (el: Element) =>
  act(async () => {
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  });
export const type = (box: HTMLTextAreaElement | HTMLInputElement, text: string) =>
  act(async () => {
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(box), "value")!.set!.call(box, text);
    box.dispatchEvent(new Event("input", { bubbles: true }));
  });
