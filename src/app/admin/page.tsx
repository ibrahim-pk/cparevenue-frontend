"use client";
import Link from "next/link";
import { useApi } from "@/lib/use";
import { usd } from "@/lib/format";
import { Stat, PageHead, Loading, ErrorBox } from "@/components/ui";

export default function Page() {
  const { data, error } = useApi("/admin/reports/overview");
  const todo: [number, string, string][] = data ? [
    [data.pendingPublishers + data.pendingAdvertisers, "applications to review", "/admin/users?status=pending"],
    [data.pendingOffers, "offers to review", "/admin/offers?status=pending"],
    [data.pendingConversions, "conversions to approve", "/admin/conversions"],
    [data.pendingPayouts, `payout requests (${usd(data.pendingPayoutCents)})`, "/admin/payouts"],
  ] : [];
  return (
    <>
      <PageHead title="Overview" />
      {error && <ErrorBox text={error} />}
      {!data ? <Loading /> : (
        <div className="space-y-6">
          <div className="card">
            <h2 className="mb-3 font-semibold text-slate-900">Needs your attention</h2>
            <ul className="space-y-2 text-sm">
              {todo.map(([n, t, h]) => (
                <li key={t}><Link href={h} className={n ? "font-semibold text-brand-700 hover:underline" : "text-slate-400"}>{n} {t}</Link></li>
              ))}
            </ul>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Active publishers" value={data.activePublishers} />
            <Stat label="Active advertisers" value={data.activeAdvertisers} />
            <Stat label="Active offers" value={data.activeOffers} />
            <Stat label="Approved conversions" value={data.approvedConversions} />
            <Stat label="Revenue" value={usd(data.revenueCents)} sub="From approved conversions" />
            <Stat label="Publisher cost" value={usd(data.publisherCostCents)} />
            <Stat label="Margin" value={usd(data.revenueCents - data.publisherCostCents)} />
            <Stat label="Paid to publishers" value={usd(data.paidCents)} />
          </div>
        </div>
      )}
    </>
  );
}
