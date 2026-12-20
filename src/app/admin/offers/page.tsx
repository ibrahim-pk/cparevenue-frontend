"use client";
import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use";
import { toast } from "@/lib/store";
import { usd } from "@/lib/format";
import { Table, Badge, Pager, Input, Select, Modal, PageHead, Loading, ErrorBox } from "@/components/ui";

function Offers() {
  const sp = useSearchParams();
  const [status, setStatus] = useState(sp.get("status") ?? "");
  const [q, setQ] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<any>(null);
  const { data, error, loading, reload } = useApi(`/admin/offers?page=${page}&status=${status}&q=${encodeURIComponent(q)}`);
  const set = async (o: any, s: string) => {
    try { await api(`/admin/offers/${o._id}`, "PATCH", { status: s }); toast("Saved"); setOpen(null); reload(); } catch (e: any) { toast(e.message, true); }
  };
  return (
    <>
      <PageHead title="Offers" />
      <div className="mb-4 flex flex-wrap gap-3">
        <Input className="max-w-xs" placeholder="Search offers" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} aria-label="Search" />
        <Select className="max-w-[10rem]" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">
          <option value="">Any status</option><option value="pending">Pending</option><option value="active">Active</option><option value="paused">Paused</option><option value="rejected">Rejected</option>
        </Select>
      </div>
      {error && <ErrorBox text={error} />}
      {loading && !data ? <Loading /> : data && (
        <>
          <Table rows={data.items} empty="No offers match." cols={[
            { head: "Offer", cell: (r: any) => <button className="text-left font-semibold text-brand-700 hover:underline" onClick={() => setOpen(r)}>{r.name}</button> },
            { head: "Advertiser", cell: (r: any) => r.advertiser?.company || r.advertiser?.name },
            { head: "Type", cell: (r: any) => r.payoutType },
            { head: "Payout", right: true, cell: (r: any) => usd(r.payoutCents) },
            { head: "Price", right: true, cell: (r: any) => usd(r.priceCents) },
            { head: "Status", cell: (r: any) => <Badge>{r.status}</Badge> },
            { head: "", cell: (r: any) => r.status === "pending" && (
              <div className="flex gap-1"><button className="btn-primary btn-sm" onClick={() => set(r, "active")}>Approve</button><button className="btn-ghost btn-sm" onClick={() => set(r, "rejected")}>Reject</button></div>) },
          ]} />
          <Pager page={data.page} limit={data.limit} total={data.total} onPage={setPage} />
        </>
      )}
      {open && (
        <Modal title={open.name} onClose={() => setOpen(null)}>
          <div className="space-y-3 text-sm text-slate-700">
            <p><b>Landing page:</b> <a href={open.url} target="_blank" rel="noopener noreferrer" className="break-all text-brand-600 underline">{open.url}</a></p>
            <p className="text-xs text-slate-500">Open it yourself and check that it matches what the offer says before approving.</p>
            <p><b>Advertiser:</b> {open.advertiser?.name} ({open.advertiser?.email})</p>
            <p><b>Countries:</b> {open.countries?.join(", ") || "All"} · <b>Devices:</b> {open.devices?.join(", ") || "All"} · <b>Incent:</b> {open.incentAllowed ? "yes" : "no"}</p>
            {open.description && <p className="whitespace-pre-line">{open.description}</p>}
            {open.restrictions && <p><b>Restrictions:</b> {open.restrictions}</p>}
            <div className="flex flex-wrap gap-2 pt-2">
              {open.status !== "active" && <button className="btn-primary btn-sm" onClick={() => set(open, "active")}>Set active</button>}
              {open.status !== "paused" && <button className="btn-ghost btn-sm" onClick={() => set(open, "paused")}>Pause</button>}
              {open.status !== "rejected" && <button className="btn-ghost btn-sm" onClick={() => set(open, "rejected")}>Reject</button>}
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
export default function Page() { return <Suspense fallback={<Loading />}><Offers /></Suspense>; }
