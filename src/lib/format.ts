export const usd = (cents: number | undefined | null) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format((cents ?? 0) / 100);
export const day = (d?: string | Date) => (d ? new Date(d).toISOString().slice(0, 10) : "");
export const num = (n: number | undefined | null) => new Intl.NumberFormat("en-US").format(n ?? 0);
export const pct = (a: number, b: number) => (b ? `${((a / b) * 100).toFixed(1)}%` : "0%");
/** "12.50" -> 1250. Never goes through floating point maths on the way back. */
export const toCents = (v: string) => {
  const m = v.trim().match(/^(\d{1,7})(?:\.(\d{1,2}))?$/);
  return m ? Number(m[1]) * 100 + Number((m[2] ?? "").padEnd(2, "0") || 0) : NaN;
};
export const fromCents = (c: number) => (c / 100).toFixed(2);
