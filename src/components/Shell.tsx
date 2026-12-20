"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useStore } from "@/lib/store";
import Brand from "./Brand";
import { Loading } from "./ui";

export type NavItem = [href: string, label: string];

/** Signed-in frame. Sends visitors of the wrong kind back to login; the API enforces the same rule. */
export default function Shell({ role, nav, children }: { role: "admin" | "publisher" | "advertiser"; nav: NavItem[]; children: ReactNode }) {
  const { me, ready, logout } = useStore();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => { if (ready && (!me || me.role !== role)) location.href = "/login"; }, [ready, me, role]);
  useEffect(() => setOpen(false), [path]);
  if (!ready || !me || me.role !== role) return <Loading />;

  const items = (
    <nav className="space-y-1" aria-label="Dashboard">
      {nav.map(([h, t]) => {
        const on = h === nav[0][0] ? path === h : path.startsWith(h);
        return <Link key={h} href={h} className={`block rounded-lg px-3 py-2 text-sm font-medium ${on ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-100"}`}>{t}</Link>;
      })}
    </nav>
  );
  return (
    <div className="min-h-screen md:flex">
      <aside className="hidden w-60 shrink-0 border-r border-slate-200 bg-white p-4 md:block">
        <div className="mb-6"><Brand name="Dashboard" /></div>
        {items}
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3">
          <button className="rounded-md p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>☰</button>
          <span className="hidden text-sm font-semibold capitalize text-slate-500 md:inline">{role}</span>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-slate-600">{me.name}</span>
            <button className="btn-ghost btn-sm" onClick={logout}>Logout</button>
          </div>
        </header>
        {open && <div className="border-b border-slate-200 bg-white p-3 md:hidden">{items}</div>}
        <main className="mx-auto max-w-6xl p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
