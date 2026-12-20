export type Site = { siteName: string; tagline: string; supportEmail: string; address: string; telegram: string; minPayoutCents: number; statOffers: string; statPaid: string; statCountries: string };
export const defaults: Site = { siteName: "CPA Revenue", tagline: "Scale Beyond The Blue.", supportEmail: "", address: "", telegram: "", minPayoutCents: 10000, statOffers: "", statPaid: "", statCountries: "" };

/** Read on the server; falls back to defaults so the site still loads if the API is down. */
export async function getSite(): Promise<Site> {
  try {
    const r = await fetch(`${process.env.API_INTERNAL_URL || "http://localhost:5000"}/api/public/site`, { next: { revalidate: 60 } });
    const j = await r.json();
    return { ...defaults, ...(j.data ?? {}) };
  } catch { return defaults; }
}
