"use client";
import { useState } from "react";
import { useApi } from "@/lib/use";
import { usd, num, pct } from "@/lib/format";
import { Stat, Table, Loading, ErrorBox, Field, Input } from "./ui";

const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Clicks, conversions and money per day and per offer. `mode` picks which money column matters. */
export default function Report({ base, mode }: { base: string; mode: "publisher" | "advertiser" | "admin" }) {
  const [from, setFrom] = useState(iso(new Date(Date.now() - 29 * 86400000)));
  const [to, setTo] = useState(iso(new Date()));
  const { data, error, loading } = useApi(`${base}?from=${from}&to=${to}`);
  const money = (r: any) => (mode === "publisher" ? r.payoutCents : r.priceCents);
  const label = mode === "publisher" ? "Earnings" : mode === "advertiser" ? "Spend" : "Revenue";
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <Field label="From"><Input type="date" value={from} max={to} onChange={(e) => setFrom(e.target.value)} /></Field>
        <Field label="To"><Input type="date" value={to} min={from} onChange={(e) => setTo(e.target.value)} /></Field>
      </div>
      {error && <ErrorBox text={error} />}
      {loading && !data ? <Loading /> : data && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Clicks" value={num(data.totals.clicks)} />
            <Stat label="Conversions" value={num(data.totals.conversions)} sub={`${pct(data.totals.conversions, data.totals.clicks)} conversion rate`} />
            <Stat label={label} value={usd(money(data.totals))} />
            {mode === "admin" && <Stat label="Margin" value={usd(data.totals.priceCents - data.totals.payoutCents)} />}
          </div>
          <h2 className="font-semibold text-slate-900">By offer</h2>
          <Table rows={data.byOffer} cols={[
            { head: "Offer", cell: (r: any) => r.name },
            { head: "Clicks", right: true, cell: (r: any) => num(r.clicks) },
            { head: "Conversions", right: true, cell: (r: any) => num(r.conversions) },
            { head: label, right: true, cell: (r: any) => usd(money(r)) },
          ]} empty="No activity in this period." />
          <h2 className="font-semibold text-slate-900">By day</h2>
          <Table rows={[...data.byDay].reverse()} cols={[
            { head: "Date", cell: (r: any) => r.date },
            { head: "Clicks", right: true, cell: (r: any) => num(r.clicks) },
            { head: "Conversions", right: true, cell: (r: any) => num(r.conversions) },
            { head: label, right: true, cell: (r: any) => usd(money(r)) },
          ]} empty="No activity in this period." />
          <p className="text-xs text-slate-500">Rejected conversions are not counted.</p>
        </>
      )}
    </div>
  );
}
