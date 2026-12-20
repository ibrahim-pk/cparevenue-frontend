"use client";
import Link from "next/link";
import { useApi } from "@/lib/use";
import { usd, num } from "@/lib/format";
import { Stat, PageHead, Loading, ErrorBox } from "@/components/ui";

export default function Page() {
  const rep = useApi("/publisher/reports");
  const pay = useApi("/publisher/payouts");
  const err = rep.error || pay.error;
  return (
    <>
      <PageHead title="Overview"><Link href="/publisher/offers" className="btn-primary">Browse offers</Link></PageHead>
      {err && <ErrorBox text={err} />}
      {!rep.data || !pay.data ? <Loading /> : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Available balance" value={usd(pay.data.balance.availableCents)} sub="Approved earnings you can withdraw" />
            <Stat label="Pending approval" value={usd(pay.data.balance.pendingCents)} sub="Waiting for review" />
            <Stat label="Paid out" value={usd(pay.data.balance.paidCents)} />
            <Stat label="Last 30 days" value={usd(rep.data.totals.payoutCents)} sub={`${num(rep.data.totals.clicks)} clicks · ${num(rep.data.totals.conversions)} conversions`} />
          </div>
          <div className="card text-sm text-slate-600">
            <b className="text-slate-900">Getting started:</b> open <Link href="/publisher/offers" className="text-brand-600 underline">Offers</Link>, copy a tracking link and send your traffic to it. Add <code>&amp;sub1=your-source</code> to see which source earns. Set your payment details in <Link href="/publisher/profile" className="text-brand-600 underline">Profile</Link>.
          </div>
        </div>
      )}
    </>
  );
}
