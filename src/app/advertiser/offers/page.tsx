"use client";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use";
import { toast } from "@/lib/store";
import { usd, toCents, fromCents } from "@/lib/format";
import { Table, Badge, Modal, Field, Input, Select, Textarea, Copy, PageHead, Loading, ErrorBox } from "@/components/ui";

export default function Page() {
  const { data, error, reload } = useApi("/advertiser/offers");
  const [edit, setEdit] = useState<any>(null); // {} = new offer
  const [info, setInfo] = useState<any>(null);
  const [err, setErr] = useState("");

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const payoutCents = toCents(v("payout")), priceCents = toCents(v("price"));
    if (isNaN(payoutCents) || isNaN(priceCents)) return setErr("Enter amounts like 2.50");
    const body = {
      name: v("name"), description: v("description"), category: v("category"), payoutType: v("payoutType"), payoutCents, priceCents, url: v("url"),
      countries: v("countries").split(/[,\s]+/).filter(Boolean), devices: f.getAll("devices").map(String),
      incentAllowed: f.get("incent") === "on", restrictions: v("restrictions"),
    };
    try {
      if (edit._id) await api(`/advertiser/offers/${edit._id}`, "PATCH", body); else await api("/advertiser/offers", "POST", body);
      toast(edit._id ? "Saved. Changes go back to review." : "Offer sent for review");
      setEdit(null); setErr(""); reload();
    } catch (e: any) { setErr(e.message); }
  }
  const toggle = async (o: any) => {
    try { await api(`/advertiser/offers/${o._id}/${o.status === "active" ? "pause" : "resume"}`, "POST"); reload(); } catch (e: any) { toast(e.message, true); }
  };

  return (
    <>
      <PageHead title="My offers"><button className="btn-primary" onClick={() => { setErr(""); setEdit({}); }}>Add offer</button></PageHead>
      {error && <ErrorBox text={error} />}
      {!data ? <Loading /> : (
        <Table rows={data} empty="You have no offers yet." cols={[
          { head: "Name", cell: (r: any) => <b>{r.name}</b> },
          { head: "Type", cell: (r: any) => r.payoutType },
          { head: "Publisher payout", right: true, cell: (r: any) => usd(r.payoutCents) },
          { head: "You pay", right: true, cell: (r: any) => usd(r.priceCents) },
          { head: "Status", cell: (r: any) => <Badge>{r.status}</Badge> },
          { head: "", cell: (r: any) => (
            <div className="flex gap-1">
              <button className="btn-ghost btn-sm" onClick={() => setInfo(r)}>Postback</button>
              <button className="btn-ghost btn-sm" onClick={() => { setErr(""); setEdit(r); }}>Edit</button>
              {(r.status === "active" || r.status === "paused") && <button className="btn-ghost btn-sm" onClick={() => toggle(r)}>{r.status === "active" ? "Pause" : "Resume"}</button>}
            </div>) },
        ]} />
      )}

      {edit && (
        <Modal title={edit._id ? "Edit offer" : "Add offer"} onClose={() => setEdit(null)}>
          <form onSubmit={save} className="space-y-4">
            <Field label="Offer name"><Input name="name" required defaultValue={edit.name} maxLength={120} /></Field>
            <Field label="Landing page URL" hint="Use {click_id} where our click id should go, for example https://example.com/?cid={click_id}. If you leave it out we add click_id for you."><Input name="url" required defaultValue={edit.url} placeholder="https://" /></Field>
            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Type"><Select name="payoutType" defaultValue={edit.payoutType ?? "CPA"}><option>CPA</option><option>CPL</option><option>CPS</option></Select></Field>
              <Field label="Publisher payout (USD)"><Input name="payout" required inputMode="decimal" defaultValue={edit.payoutCents != null ? fromCents(edit.payoutCents) : ""} /></Field>
              <Field label="You pay (USD)"><Input name="price" required inputMode="decimal" defaultValue={edit.priceCents != null ? fromCents(edit.priceCents) : ""} /></Field>
            </div>
            <Field label="Category"><Input name="category" defaultValue={edit.category} maxLength={60} /></Field>
            <Field label="Countries" hint="Two-letter codes separated by commas, for example US, CA, GB. Leave empty for all."><Input name="countries" defaultValue={(edit.countries ?? []).join(", ")} /></Field>
            <div className="flex flex-wrap gap-4 text-sm">
              {["desktop", "mobile", "tablet"].map((d) => <label key={d} className="flex items-center gap-2 capitalize"><input type="checkbox" name="devices" value={d} defaultChecked={(edit.devices ?? []).includes(d)} />{d}</label>)}
              <label className="flex items-center gap-2"><input type="checkbox" name="incent" defaultChecked={edit.incentAllowed} />Incentivized traffic allowed</label>
            </div>
            <Field label="Description"><Textarea name="description" defaultValue={edit.description} maxLength={2000} /></Field>
            <Field label="Restrictions"><Textarea name="restrictions" rows={2} defaultValue={edit.restrictions} maxLength={1000} /></Field>
            {err && <ErrorBox text={err} />}
            <div className="flex justify-end gap-2"><button type="button" className="btn-ghost" onClick={() => setEdit(null)}>Cancel</button><button className="btn-primary">Save</button></div>
          </form>
        </Modal>
      )}

      {info && (
        <Modal title={`Postback: ${info.name}`} onClose={() => setInfo(null)}>
          <div className="space-y-3 text-sm text-slate-700">
            <p>Call this URL from your server when a lead or sale happens. Replace <code>{"{click_id}"}</code> with the click id we sent to your landing page and <code>{"{transaction_id}"}</code> with your own unique order or lead id.</p>
            <div className="flex gap-2"><input readOnly className="input font-mono text-xs" value={info.postbackUrl} onFocus={(e) => e.target.select()} /><Copy text={info.postbackUrl} /></div>
            <p className="text-xs text-slate-500">Keep this URL private: it contains your secret key. The payout is always taken from the offer; amounts in the URL are ignored. The same transaction id is only counted once.</p>
          </div>
        </Modal>
      )}
    </>
  );
}
