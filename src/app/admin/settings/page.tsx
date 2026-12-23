"use client";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use";
import { toast } from "@/lib/store";
import { toCents, fromCents } from "@/lib/format";
import { Field, Input, PageHead, Loading, ErrorBox } from "@/components/ui";

export default function Page() {
  const { data, error } = useApi("/admin/settings");
  const [err, setErr] = useState("");
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const min = toCents(v("min"));
    if (isNaN(min)) return setErr("Minimum payout must look like 100.00");
    try {
      await api("/admin/settings", "PATCH", {
        siteName: v("siteName"), tagline: v("tagline"), supportEmail: v("supportEmail"), address: v("address"), telegram: v("telegram"),
        minPayoutCents: min, autoApprovePublishers: f.get("autoPub") === "on", autoApproveConversions: f.get("autoConv") === "on",
        statYears: v("statYears"), statOffers: v("statOffers"), statAffiliates: v("statAffiliates"),
        statPaid: data!.statPaid ?? "", statCountries: data!.statCountries ?? "", // no longer shown; kept as they were
      });
      toast("Settings saved"); setErr("");
    } catch (e: any) { setErr(e.message); }
  }
  return (
    <>
      <PageHead title="Settings" />
      {error && <ErrorBox text={error} />}
      {!data ? <Loading /> : (
        <form onSubmit={save} className="card max-w-2xl space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Site name"><Input name="siteName" defaultValue={data.siteName} maxLength={80} /></Field>
            <Field label="Tagline"><Input name="tagline" defaultValue={data.tagline} maxLength={120} /></Field>
            <Field label="Support email"><Input name="supportEmail" type="email" defaultValue={data.supportEmail} /></Field>
            <Field label="Telegram link"><Input name="telegram" defaultValue={data.telegram} placeholder="https://t.me/…" maxLength={200} /></Field>
          </div>
          <Field label="Address"><Input name="address" defaultValue={data.address} maxLength={300} /></Field>
          <Field label="Minimum payout (USD)"><Input name="min" inputMode="decimal" defaultValue={fromCents(data.minPayoutCents)} /></Field>
          <div className="space-y-2 text-sm">
            <label className="flex items-center gap-2"><input type="checkbox" name="autoPub" defaultChecked={data.autoApprovePublishers} />Approve publisher applications automatically</label>
            <label className="flex items-center gap-2"><input type="checkbox" name="autoConv" defaultChecked={data.autoApproveConversions} />Approve conversions automatically (otherwise you approve each one)</label>
          </div>
          <div>
            <div className="label">Home page numbers ("Our Strengths")</div>
            <p className="mb-2 text-xs text-slate-500">Each number is shown only when filled in, for example 18, 300+ or 40,000+. Use real figures: visitors rely on them. &quot;Support 24/7&quot; is always shown.</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Years online"><Input name="statYears" placeholder="e.g. 5" defaultValue={data.statYears} maxLength={30} /></Field>
              <Field label="Top industry CPA offers"><Input name="statOffers" placeholder="e.g. 300+" defaultValue={data.statOffers} maxLength={30} /></Field>
              <Field label="Active affiliates"><Input name="statAffiliates" placeholder="e.g. 1,000+" defaultValue={data.statAffiliates} maxLength={30} /></Field>
            </div>
          </div>
          {err && <ErrorBox text={err} />}
          <button className="btn-primary">Save settings</button>
        </form>
      )}
    </>
  );
}
