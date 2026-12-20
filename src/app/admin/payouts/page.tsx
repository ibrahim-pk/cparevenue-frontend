"use client";
import { useState } from "react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use";
import { toast } from "@/lib/store";
import { usd, day } from "@/lib/format";
import { Table, Badge, Pager, Select, Modal, Field, Input, PageHead, Loading, ErrorBox } from "@/components/ui";

export default function Page() {
  const [status, setStatus] = useState("pending");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<{ p: any; action: "pay" | "reject" } | null>(null);
  const { data, error, loading, reload } = useApi(`/admin/payouts?page=${page}&status=${status}`);
  async function decide(form: FormData) {
    if (!open) return;
    try {
      await api(`/admin/payouts/${open.p._id}/${open.action}`, "POST", { reference: String(form.get("reference") ?? ""), note: String(form.get("note") ?? "") });
      toast("Saved"); setOpen(null); reload();
    } catch (e: any) { toast(e.message, true); }
  }
  return (
    <>
      <PageHead title="Payouts" />
      <Select className="mb-4 max-w-[10rem]" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Status">
        <option value="">All</option><option value="pending">Pending</option><option value="paid">Paid</option><option value="rejected">Rejected</option>
      </Select>
      {error && <ErrorBox text={error} />}
      {loading && !data ? <Loading /> : data && (
        <>
          <Table rows={data.items} empty="No payout requests." cols={[
            { head: "Requested", cell: (r: any) => day(r.createdAt) },
            { head: "Publisher", cell: (r: any) => <div>{r.publisher?.name}<div className="text-xs text-slate-500">{r.publisher?.email}</div></div> },
            { head: "Amount", right: true, cell: (r: any) => <b>{usd(r.amountCents)}</b> },
            { head: "Pay to", cell: (r: any) => <div className="capitalize">{r.method}<div className="break-all text-xs normal-case text-slate-500">{r.account}</div></div> },
            { head: "Status", cell: (r: any) => <Badge>{r.status}</Badge> },
            { head: "", cell: (r: any) => r.status === "pending" && (
              <div className="flex gap-1"><button className="btn-primary btn-sm" onClick={() => setOpen({ p: r, action: "pay" })}>Mark paid</button><button className="btn-ghost btn-sm" onClick={() => setOpen({ p: r, action: "reject" })}>Reject</button></div>) },
          ]} />
          <Pager page={data.page} limit={data.limit} total={data.total} onPage={setPage} />
        </>
      )}
      {open && (
        <Modal title={open.action === "pay" ? `Mark ${usd(open.p.amountCents)} as paid` : "Reject request"} onClose={() => setOpen(null)}>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); decide(new FormData(e.currentTarget)); }}>
            {open.action === "pay" && <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800">This only records the payment. Send the money to {open.p.account} yourself first.</p>}
            {open.action === "pay" && <Field label="Payment reference"><Input name="reference" maxLength={200} /></Field>}
            <Field label="Note to publisher"><Input name="note" maxLength={500} /></Field>
            <div className="flex justify-end gap-2"><button type="button" className="btn-ghost" onClick={() => setOpen(null)}>Cancel</button><button className={open.action === "pay" ? "btn-primary" : "btn-danger"}>{open.action === "pay" ? "Confirm paid" : "Reject"}</button></div>
          </form>
        </Modal>
      )}
    </>
  );
}
