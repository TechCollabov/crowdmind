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
  // Two state parties in each of 50 states, plus three national committees for each major party.
  parties: 50 * 2 + 3 * 2,
};

/** Assumed spend per campaign each cycle: a subscription, plus checks with real people. */
export const spend = {
  stateLegislature: prices.local * 6 + prices.surveyCheck,
  larger: prices.campaign * 8 + prices.surveyCheck * 3,
  parties: prices.team * 12 + prices.surveyCheck * 6,
};

// The 2024 cycle, the latest with a presidential race. Federal elections: $14.8 billion spent by
// candidates, parties and outside groups (NBC, 2026). State elections: $4.6 billion raised by
// candidates, parties and ballot measure committees (OpenSecrets projection, 2024).
export const electionMoney = 14.8e9 + 4.6e9;
// A pollster's rule of thumb is "10% or less" of campaign spending on research, so this is a ceiling.
export const tam = electionMoney * 0.1;
export const sam =
  campaigns.stateLegislature * spend.stateLegislature +
  campaigns.larger * spend.larger +
  campaigns.parties * spend.parties;
/** A goal for the 2028 cycle, not a forecast. */
export const goal = { stateLegislature: 150, larger: 40 };
export const som = goal.stateLegislature * spend.stateLegislature + goal.larger * spend.larger;

/**
 * A later market, never added to the figures above. Counted from the IRS list of tax-exempt
 * organizations (7 December 2026): 501(c)(3) to (c)(6) groups with revenue of $1 million or more, in
 * category codes ending 01 (alliances and advocacy), R (civil rights and advocacy, except R20) or
 * W24 (citizen participation). Unions and trade associations outside those codes are left out.
 * A few are service groups, so treat the count as rough.
 */
export const advocacyGroups = { small: 1590, medium: 433, large: 115 };
/** Assumed spend a year: the Local, Campaign and Team plans, plus checks with real people. */
const advocacySpend = {
  small: prices.local * 12 + prices.surveyCheck,
  medium: prices.campaign * 12 + prices.surveyCheck * 2,
  large: prices.team * 12 + prices.surveyCheck * 4,
};
/** For two years, to match the election cycle used above. */
export const advocacyMarket =
  2 *
  (advocacyGroups.small * advocacySpend.small +
    advocacyGroups.medium * advocacySpend.medium +
    advocacyGroups.large * advocacySpend.large);
