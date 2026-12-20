"use client";
import Link from "next/link";
import { useApi } from "@/lib/use";
import { usd, num } from "@/lib/format";
import { Stat, PageHead, Loading, ErrorBox } from "@/components/ui";

export default function Page() {
  const { data, error } = useApi("/advertiser/reports");
  const offers = useApi("/advertiser/offers");
  const pending = (offers.data ?? []).filter((o: any) => o.status === "pending").length;
  return (
    <>
      <PageHead title="Overview"><Link href="/advertiser/offers" className="btn-primary">Manage offers</Link></PageHead>
      {(error || offers.error) && <ErrorBox text={error || offers.error} />}
      {!data || !offers.data ? <Loading /> : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Offers" value={offers.data.length} sub={pending ? `${pending} waiting for review` : undefined} />
            <Stat label="Clicks (30 days)" value={num(data.totals.clicks)} />
            <Stat label="Conversions (30 days)" value={num(data.totals.conversions)} />
            <Stat label="Spend (30 days)" value={usd(data.totals.priceCents)} />
          </div>
          <div className="card text-sm text-slate-600">
            <b className="text-slate-900">How it works:</b> add an offer, we review it, then publishers can promote it. When a lead or sale happens, call the postback URL shown on your offer with the <code>click_id</code> we passed to your landing page.
          </div>
        </div>
      )}
    </>
  );
}
