"use client";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { api } from "@/lib/api";
import { useStore, type Me } from "@/lib/store";
import { ErrorBox } from "@/components/ui";
import Brand from "@/components/Brand";
import { Icon } from "@/components/home/icons";

export default function LoginForm({ name }: { name: string }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = useStore((s) => s.set);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setErr("");
    try {
      const me = await api<Me>("/auth/login", "POST", { email: String(f.get("email")).trim(), password: String(f.get("password")) });
      set(me);
      location.href = `/${me.role}`;
    } catch (e: any) { setErr(e.message); setBusy(false); }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-slate-100 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center"><Brand name={name} /></div>
        <div className="form-card">
          <div className="form-head">
            <h1 className="text-2xl font-extrabold uppercase tracking-wide">Welcome back</h1>
            <p className="mt-1 text-sm text-slate-500">Login to manage your campaigns</p>
          </div>
          <form onSubmit={submit} className="space-y-4 p-7">
            <label className="relative block">
              <Icon name="envelope" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input name="email" type="email" required autoComplete="email" placeholder="Email address" aria-label="Email address" className="soft pl-12" />
            </label>
            <label className="relative block">
              <Icon name="lock" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input name="password" type="password" required autoComplete="current-password" placeholder="Password" aria-label="Password" className="soft pl-12" />
            </label>
            <div className="text-right text-sm"><Link href="/forgot" className="font-semibold text-brand-600 hover:underline">Forgot password?</Link></div>
            {err && <ErrorBox text={err} />}
            <button className="btn-cta" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
            <div className="border-t border-slate-100 pt-5 text-center text-sm">
              <p className="text-slate-500">Don&apos;t have an account?</p>
              <Link href="/register" className="mt-1 inline-block font-bold text-brand-600 hover:underline">Join {name}</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
