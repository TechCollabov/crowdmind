// The market sizing and proposed prices in the pitch deck. US only, for one two-year election cycle.
// Change an assumption here and the slides follow.

/** Proposed, not yet tested with customers. The same for every party. */
export const prices = { local: 299, campaign: 1500, team: 5000, surveyCheck: 4000 } as const;

// One campaign from each major party. An assumption, slightly high for some offices.
const PER_SEAT = 2;
export const campaigns = {
  // Ballotpedia, 7 October 2026: 6,137 seats up, 2,085 of them uncontested.
  stateLegislature: (6137 - 2085) * PER_SEAT,
  // 435 House and 35 Senate seats, plus 296 state executive offices (Ballotpedia, October 2026).
  larger: (435 + 35 + 296) * PER_SEAT,
};

/** Assumed spend per campaign each cycle: a subscription, plus checks with real people. */
export const spend = {
  stateLegislature: prices.local * 6 + prices.surveyCheck,
  larger: prices.campaign * 8 + prices.surveyCheck * 3,
};

// Raised by candidates: Congress 2026 (USAFacts, 22 December 2026) and state 2024 (OpenSecrets
// projection).
const raised = 3.84e9 + 2.6e9;
// A pollster's rule of thumb is "10% or less" of campaign spending on research, so this is a ceiling.
export const tam = raised * 0.1;
export const sam =
  campaigns.stateLegislature * spend.stateLegislature + campaigns.larger * spend.larger;
/** A goal for the 2028 cycle, not a forecast. */
export const goal = { stateLegislature: 150, larger: 40 };
export const som = goal.stateLegislature * spend.stateLegislature + goal.larger * spend.larger;
