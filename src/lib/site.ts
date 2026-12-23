export type Site = { siteName: string; tagline: string; supportEmail: string; address: string; telegram: string; minPayoutCents: number; statOffers: string; statPaid: string; statCountries: string; statYears: string; statAffiliates: string };
export const defaults: Site = { siteName: "CPA Revenue", tagline: "Scale Beyond The Blue.", supportEmail: "", address: "", telegram: "", minPayoutCents: 10000, statOffers: "", statPaid: "", statCountries: "", statYears: "", statAffiliates: "" };

const API = process.env.API_INTERNAL_URL || "http://localhost:5000";

/** Read on the server; falls back to defaults so the site still loads if the API is down. */
export async function getSite(): Promise<Site> {
  try {
    const r = await fetch(`${API}/api/public/site`, { next: { revalidate: 60 } });
    const j = await r.json();
    return { ...defaults, ...(j.data ?? {}) };
  } catch { return defaults; }
}

/** Only what a visitor may see: no landing page, price or postback key. */
export type PublicOffer = { id: string; name: string; payoutType: "CPA" | "CPL" | "CPS"; payoutCents: number; countries: string[] };

/** Live offers sorted by payout. Empty when the API is unreachable, so the home page hides the section. */
export async function getTopOffers(): Promise<PublicOffer[]> {
  try {
    const r = await fetch(`${API}/api/public/offers`, { next: { revalidate: 300 } });
    if (!r.ok) return [];
    const j = await r.json();
    return Array.isArray(j.data) ? j.data : [];
  } catch { return []; }
}
