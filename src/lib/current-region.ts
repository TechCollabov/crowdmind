import { createServerFn } from "@tanstack/react-start";
import { findRegion } from "./regions";

/** The region this copy runs in. Set on the server, so one build works in every region. */
export const currentRegion = createServerFn({ method: "GET" }).handler(() =>
  findRegion(process.env["CROWDMIND_REGION"]),
);
