"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import { ErrorBox } from "./ui";

export default function ResetForm() {
  const token = useSearchParams().get("token") ?? "";
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("password") !== f.get("password2")) return setErr("The two passwords do not match");
    setBusy(true); setErr("");
    try { await api("/auth/reset", "POST", { token, password: String(f.get("password")) }); setDone(true); }
    catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }
  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 px-4 py-10">
      <div className="form-card w-full max-w-sm p-7">
        <h1 className="text-xl font-extrabold uppercase tracking-wide text-slate-900">New password</h1>
        <div className="mt-1 h-0.5 w-10 rounded bg-brand-500" aria-hidden />
        {done ? (
          <><p className="mt-5 text-sm text-slate-600">Your password was changed.</p><Link href="/login" className="btn-cta mt-5">Go to login</Link></>
        ) : (
          <form onSubmit={submit} className="mt-5 space-y-4">
            <input name="password" type="password" required minLength={8} autoComplete="new-password" placeholder="New password (at least 8 characters)" aria-label="New password" className="soft" />
            <input name="password2" type="password" required minLength={8} autoComplete="new-password" placeholder="Repeat password" aria-label="Repeat password" className="soft" />
            {err && <ErrorBox text={err} />}
            <button className="btn w-full bg-slate-900 py-3 text-white hover:bg-slate-800" disabled={!token || busy}>Change password</button>
            {!token && <p className="text-xs text-red-600">This link is incomplete. Open the link from your email again.</p>}
          </form>
        )}
        <p className="mt-6 text-center"><Link href="/login" className="text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-brand-600">Back to login</Link></p>
      </div>
    </div>
  );
}
