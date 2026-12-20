"use client";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { useApi } from "@/lib/use";
import { toast, useStore } from "@/lib/store";
import { usd, day, toCents, fromCents } from "@/lib/format";
import { Stat, Table, Badge, Field, Input, Select, PageHead, Loading, ErrorBox } from "@/components/ui";

export default function Page() {
  const { data, error, reload } = useApi("/publisher/payouts");
  const me = useStore((s) => s.me);
  const [err, setErr] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const amountCents = toCents(String(f.get("amount")));
    if (isNaN(amountCents) || amountCents < 1) return setErr("Enter an amount like 150.00");
    try {
      await api("/publisher/payouts", "POST", { amountCents, method: String(f.get("method")), account: String(f.get("account")).trim() });
      toast("Payout requested"); setErr(""); reload();
    } catch (e: any) { setErr(e.message); }
  }
  return (
    <>
      <PageHead title="Payouts" />
      {error && <ErrorBox text={error} />}
      {!data ? <Loading /> : (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Available" value={usd(data.balance.availableCents)} />
            <Stat label="Requested" value={usd(data.balance.requestedCents)} />
            <Stat label="Paid" value={usd(data.balance.paidCents)} />
            <Stat label="Waiting for approval" value={usd(data.balance.pendingCents)} />
          </div>
          <form onSubmit={submit} className="card grid gap-4 sm:grid-cols-4" key={data.items.length}>
            <Field label="Amount (USD)"><Input name="amount" inputMode="decimal" placeholder={fromCents(data.balance.availableCents)} required /></Field>
            <Field label="Method"><Select name="method" defaultValue={me?.payoutMethod || "paypal"}><option value="wire">Wire</option><option value="paypal">PayPal</option><option value="crypto">Crypto</option></Select></Field>
            <div className="sm:col-span-2"><Field label="Account / wallet"><Input name="account" required defaultValue={me?.payoutAccount} maxLength={300} /></Field></div>
            {err && <div className="sm:col-span-4"><ErrorBox text={err} /></div>}
            <div className="sm:col-span-4"><button className="btn-primary">Request payout</button></div>
          </form>
          <Table rows={data.items} empty="No payout requests yet." cols={[
            { head: "Date", cell: (r: any) => day(r.createdAt) },
            { head: "Amount", right: true, cell: (r: any) => usd(r.amountCents) },
            { head: "Method", cell: (r: any) => r.method },
            { head: "Status", cell: (r: any) => <Badge>{r.status}</Badge> },
            { head: "Note", cell: (r: any) => [r.reference, r.note].filter(Boolean).join(" · ") },
          ]} />
        </div>
      )}
    </>
  );
}
