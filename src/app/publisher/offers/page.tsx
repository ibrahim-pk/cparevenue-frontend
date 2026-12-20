"use client";
import { useState } from "react";
import { useApi } from "@/lib/use";
import { usd } from "@/lib/format";
import { Table, Pager, Input, Select, Modal, Copy, PageHead, Loading, ErrorBox, Badge } from "@/components/ui";

export default function Page() {
  const [page, setPage] = useState(1);
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [open, setOpen] = useState<any>(null);
  const { data, error, loading } = useApi(`/publisher/offers?page=${page}&q=${encodeURIComponent(q)}&type=${type}`);
  return (
    <>
      <PageHead title="Offers" />
      <div className="mb-4 flex flex-wrap gap-3">
        <Input className="max-w-xs" placeholder="Search offers" value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} aria-label="Search" />
        <Select className="max-w-[10rem]" value={type} onChange={(e) => { setType(e.target.value); setPage(1); }} aria-label="Type">
          <option value="">All types</option><option>CPA</option><option>CPL</option><option>CPS</option>
        </Select>
      </div>
      {error && <ErrorBox text={error} />}
      {loading && !data ? <Loading /> : data && (
        <>
          <Table rows={data.items} empty="No offers match." cols={[
            { head: "Offer", cell: (r: any) => <button className="text-left font-semibold text-brand-700 hover:underline" onClick={() => setOpen(r)}>{r.name}</button> },
            { head: "Type", cell: (r: any) => r.payoutType },
            { head: "Payout", right: true, cell: (r: any) => usd(r.payoutCents) },
            { head: "Countries", cell: (r: any) => r.countries.join(", ") || "All" },
            { head: "Incent", cell: (r: any) => (r.incentAllowed ? "Allowed" : "Not allowed") },
            { head: "", cell: (r: any) => <Copy text={r.link} label="Copy link" /> },
          ]} />
          <Pager page={data.page} limit={data.limit} total={data.total} onPage={setPage} />
        </>
      )}
      {open && (
        <Modal title={open.name} onClose={() => setOpen(null)}>
          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex gap-2"><Badge>{open.payoutType}</Badge><span className="font-semibold">{usd(open.payoutCents)} per action</span></div>
            {open.description && <p className="whitespace-pre-line">{open.description}</p>}
            <p><b>Countries:</b> {open.countries.join(", ") || "All"}</p>
            <p><b>Devices:</b> {open.devices.join(", ") || "All"}</p>
            <p><b>Incentivized traffic:</b> {open.incentAllowed ? "Allowed" : "Not allowed"}</p>
            {open.restrictions && <p><b>Restrictions:</b> {open.restrictions}</p>}
            <div>
              <div className="label">Your tracking link</div>
              <div className="flex gap-2"><input readOnly className="input font-mono text-xs" value={open.link} onFocus={(e) => e.target.select()} /><Copy text={open.link} /></div>
              <p className="mt-1 text-xs text-slate-500">Put your own source name after <code>sub1=</code> to track it in reports.</p>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
