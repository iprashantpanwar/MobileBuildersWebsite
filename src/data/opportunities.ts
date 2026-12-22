// Hackathons, awards and open calls worth knowing about. Add one here and it appears in the
// Opportunities section; once its deadline passes it drops off the page by itself.

export type OpportunityKind = "Award" | "Hackathon" | "Call for speakers" | "Challenge";

export type Opportunity = {
  id: string;
  title: string;
  kind: OpportunityKind;
  /** Who runs it, e.g. "Mobile Builders" or a partner. */
  organizer: string;
  summary: string;
  /** Who can take part, shown as a callout. */
  eligibility?: string;
  /** ISO 8601 date the opportunity closes. Leave null when no date has been announced. */
  deadline: string | null;
  cta: { label: string; url: string };
  /** Text for the round emblem on the card: words around the ring, and a short centre mark. */
  emblem?: { ring: string; center: string };
  /** Award categories, shown as emblem tiles under the card. */
  categories?: { heading: string; items: AwardCategory[] };
};

/** Tile colours from the Builder's Choice Awards identity. */
export type AwardTile = "forest" | "sage" | "lavender" | "peach" | "charcoal";

export type AwardCategory = {
  name: string;
  /** Emblem file in public/awards/. */
  emblem: string;
  tile: AwardTile;
};

// The Builders Choice Awards '26 have ended; their winners are in awards.ts.
export const OPPORTUNITIES: Opportunity[] = [];
