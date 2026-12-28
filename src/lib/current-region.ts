import { createServerFn } from "@tanstack/react-start";
import { findRegion } from "./regions";

/** The region this copy runs in. Set on the server, so one build works in every region. */
const fromServer = createServerFn({ method: "GET" }).handler(() =>
  findRegion(process.env["CROWDMIND_REGION"]),
);

/** The static demo on GitHub Pages has no server to ask, so its region is set in the build. */
export const currentRegion = async () => {
  const fixed: string | undefined = import.meta.env["VITE_STATIC_REGION"];
  return fixed ? findRegion(fixed) : fromServer();
};
