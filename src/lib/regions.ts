/**
 * One entry per legal region. Each region runs its own complete copy of the app, so
 * nothing personal is shared between them. The product rules are the same everywhere
 * and are deliberately not settings here.
 */
export type RegionRule = { text: string; source?: { label: string; url: string } };
export type Region = {
  id: string;
  name: string;
  /** Things to confirm with a lawyer in this region. Not legal advice. */
  checklist: RegionRule[];
};

export const regions: Record<string, Region> = {
  us: {
    id: "us",
    name: "United States",
    checklist: [
      {
        text: 'Federal campaigns: public ads, including paid online ads, say who paid. For example, "Paid for by the Sam Jones for Congress Committee".',
        source: {
          label: "Federal Election Commission",
          url: "https://www.fec.gov/help-candidates-and-committees/advertising-and-disclaimers/",
        },
      },
      {
        text: "State and local campaigns: check that state's own funder wording.",
        source: {
          label: "Find a state election office",
          url: "https://www.usa.gov/state-election-office",
        },
      },
      {
        text: "AI disclosure: rules differ by state and are changing. Check every state where the message will run.",
        source: {
          label: "National Conference of State Legislatures",
          url: "https://www.ncsl.org/news/details/when-ai-campaign-ads-fake-reality",
        },
      },
      {
        text: "Voting dates, places and rules come only from official sources.",
        source: { label: "Vote.gov", url: "https://vote.gov" },
      },
      { text: "Check state privacy laws before collecting any survey answers." },
    ],
  },
};

/** Never guesses: a copy with a missing or misspelled region must not pass as another one. */
export function findRegion(id: string | undefined): Region | null {
  const key = id?.trim().toLowerCase();
  return key && Object.hasOwn(regions, key) ? regions[key]! : null;
}

export function healthResponse(id: string | undefined): Response {
  const region = findRegion(id);
  return Response.json(
    region
      ? { status: "ok", region: region.id }
      : { status: "error", problem: "CROWDMIND_REGION is missing or unknown" },
    { status: region ? 200 : 503, headers: { "cache-control": "no-store" } },
  );
}
