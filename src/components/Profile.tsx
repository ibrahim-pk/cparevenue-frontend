"use client";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { useStore, toast, type Me } from "@/lib/store";
import { Field, Input, Select, ErrorBox } from "./ui";

export default function Profile() {
  const { me, set } = useStore();
  const [err, setErr] = useState("");
  const [perr, setPerr] = useState("");
  if (!me) return null;
  const pub = me.role === "publisher";

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const body: any = { name: v("name"), company: v("company"), website: v("website"), country: v("country"), phone: v("phone"), telegram: v("telegram"), skype: v("skype"), whatsapp: v("whatsapp") };
    if (pub) { body.payoutMethod = v("payoutMethod"); body.payoutAccount = v("payoutAccount"); }
    try { set(await api<Me>("/auth/me", "PATCH", body)); toast("Profile saved"); setErr(""); } catch (e: any) { setErr(e.message); }
  }
  async function pw(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    try { await api("/auth/password", "POST", { current: String(f.get("current")), next: String(f.get("next")) }); toast("Password changed"); setPerr(""); (e.target as HTMLFormElement).reset(); } catch (e: any) { setPerr(e.message); }
  }
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <form onSubmit={save} className="card space-y-4">
        <h2 className="font-semibold text-slate-900">Your details</h2>
        <p className="text-sm text-slate-500">{me.email}</p>
        <Field label="Name"><Input name="name" defaultValue={me.name} required maxLength={100} /></Field>
        <Field label="Company"><Input name="company" defaultValue={me.company} maxLength={150} /></Field>
        <Field label="Website"><Input name="website" defaultValue={me.website} maxLength={300} /></Field>
        <Field label="Country"><Input name="country" defaultValue={me.country} maxLength={80} /></Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Phone"><Input name="phone" defaultValue={me.phone} maxLength={30} /></Field>
          <Field label="Telegram"><Input name="telegram" defaultValue={me.telegram} maxLength={100} /></Field>
          <Field label="Skype"><Input name="skype" defaultValue={me.skype} maxLength={100} /></Field>
          <Field label="WhatsApp"><Input name="whatsapp" defaultValue={me.whatsapp} maxLength={30} /></Field>
        </div>
        {pub && (
          <>
            <Field label="Payment method">
              <Select name="payoutMethod" defaultValue={me.payoutMethod ?? ""}><option value="">Not set</option><option value="wire">Wire</option><option value="paypal">PayPal</option><option value="crypto">Crypto</option></Select>
            </Field>
            <Field label="Payment account" hint="Bank details, PayPal email or wallet address. Double-check it: payments go here."><Input name="payoutAccount" defaultValue={me.payoutAccount} maxLength={300} /></Field>
          </>
        )}
        {err && <ErrorBox text={err} />}
        <button className="btn-primary">Save</button>
      </form>
      <form onSubmit={pw} className="card h-fit space-y-4">
        <h2 className="font-semibold text-slate-900">Change password</h2>
        <Field label="Current password"><Input name="current" type="password" required autoComplete="current-password" /></Field>
        <Field label="New password" hint="At least 8 characters. Other devices are signed out."><Input name="next" type="password" required minLength={8} autoComplete="new-password" /></Field>
        {perr && <ErrorBox text={perr} />}
        <button className="btn-primary">Change password</button>
      </form>
    </div>
  );
}
