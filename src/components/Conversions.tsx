"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use";
import { toast } from "@/lib/store";
import { usd, day } from "@/lib/format";
import { Badge, Table, Pager, Select, Loading, ErrorBox } from "./ui";

export default function Conversions({ base, mode }: { base: string; mode: "publisher" | "advertiser" | "admin" }) {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState("");
  const { data, error, loading, reload } = useApi(`${base}?page=${page}&status=${status}`);
  const act = async (id: string, a: string) => {
    try { await api(`${base}/${id}/${a}`, "POST"); toast("Saved"); reload(); } catch (e: any) { toast(e.message, true); }
  };
  return (
    <div className="space-y-4">
      <Select className="max-w-xs" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">
        <option value="">All statuses</option><option value="pending">Pending</option><option value="approved">Approved</option><option value="rejected">Rejected</option>
      </Select>
      {error && <ErrorBox text={error} />}
      {loading && !data ? <Loading /> : data && (
        <>
          <Table rows={data.items} empty="No conversions yet." cols={[
            { head: "Date", cell: (r: any) => day(r.createdAt) },
            { head: "Offer", cell: (r: any) => r.offer?.name ?? "—" },
            { head: "Transaction", cell: (r: any) => <span className="font-mono text-xs">{r.txnId}</span> },
            ...(mode !== "publisher" ? [{ head: "Publisher", cell: (r: any) => r.publisher?.name ?? "—" }] : []),
            ...(mode !== "advertiser" ? [{ head: "Payout", right: true, cell: (r: any) => usd(r.payoutCents) }] : []),
            ...(mode !== "publisher" ? [{ head: "Price", right: true, cell: (r: any) => usd(r.priceCents) }] : []),
            { head: "Status", cell: (r: any) => <Badge>{r.status}</Badge> },
            ...(mode === "admin" ? [{ head: "", cell: (r: any) => (
              <div className="flex gap-1">
                {r.status !== "approved" && <button className="btn-primary btn-sm" onClick={() => act(r._id, "approve")}>Approve</button>}
                {r.status !== "rejected" && <button className="btn-ghost btn-sm" onClick={() => act(r._id, "reject")}>Reject</button>}
              </div>) }] : []),
          ]} />
          <Pager page={data.page} limit={data.limit} total={data.total} onPage={setPage} />
        </>
      )}
    </div>
  );
}
