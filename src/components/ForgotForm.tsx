"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { ErrorBox } from "./ui";
import Brand from "./Brand";

export default function ForgotForm({ name }: { name: string }) {
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true); setErr("");
    try { await api("/auth/forgot", "POST", { email: String(new FormData(e.currentTarget).get("email")).trim() }); setDone(true); }
    catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }
  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex justify-center"><Brand name={name} /></div>
        <div className="form-card p-7">
          <h1 className="text-xl font-extrabold uppercase tracking-wide text-slate-900">Recovery</h1>
          <div className="mt-1 h-0.5 w-10 rounded bg-brand-500" aria-hidden />
          {done ? (
            <p className="mt-5 text-sm leading-relaxed text-slate-600">If an active account uses that email, a reset link is on its way. It works for one hour. No email? Ask support to set a temporary password for you.</p>
          ) : (
            <form onSubmit={submit} className="mt-5 space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-500">Email address</span>
                <input name="email" type="email" required autoComplete="email" placeholder="name@example.com" className="soft" />
              </label>
              {err && <ErrorBox text={err} />}
              <button className="btn w-full bg-slate-900 py-3 text-white hover:bg-slate-800" disabled={busy}>{busy ? "Sending…" : "Send reset link"}</button>
            </form>
          )}
          <p className="mt-6 text-center"><Link href="/login" className="text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-brand-600">Back to login</Link></p>
        </div>
      </div>
    </div>
  );
}
