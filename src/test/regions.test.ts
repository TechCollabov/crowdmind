import { describe, expect, it } from "vitest";
import { findRegion, healthResponse, regions } from "@/lib/regions";

describe("Regions", () => {
  it("finds a region by its setting", () => {
    expect(findRegion("us")?.name).toBe("United States");
    expect(findRegion(" US ")?.id).toBe("us");
  });

  it("never falls back to another region", () => {
    for (const id of [undefined, "", "usa", "eu", "constructor", "__proto__"])
      expect(findRegion(id)).toBeNull();
  });

  it("only reports healthy when the region is known", async () => {
    const good = healthResponse("us");
    expect(good.status).toBe(200);
    expect(await good.json()).toEqual({ status: "ok", region: "us" });
    expect(healthResponse(undefined).status).toBe(503);
  });

  it("links every source over https", () => {
    for (const region of Object.values(regions))
      for (const rule of region.checklist)
        if (rule.source) expect(new URL(rule.source.url).protocol).toBe("https:");
  });
});
