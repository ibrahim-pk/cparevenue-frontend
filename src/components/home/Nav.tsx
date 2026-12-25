"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useStore } from "@/lib/store";
import Brand from "../Brand";
import { Icon } from "./icons";

const links = [["/", "Home"], ["/register", "Publishers"], ["/register-advertiser", "Advertisers"], ["/contact", "Contact"]] as const;

export default function Nav({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const me = useStore((s) => s.me);
  useEffect(() => setOpen(false), [path]);

  const actions = me
    ? <Link href={`/${me.role}`} className="btn-primary">Dashboard</Link>
    : <><Link href="/login" className="btn-outline">Login</Link><Link href="/register" className="btn-primary">Join now</Link></>;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Brand name={name} />
        <nav className="hidden items-center gap-8 text-sm lg:flex" aria-label="Main">
          {links.map(([h, t]) => (
            <Link key={h} href={h} aria-current={path === h ? "page" : undefined}
              className={path === h ? "font-semibold text-slate-900" : "text-slate-600 hover:text-slate-900"}>{t}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">{actions}</div>
        <button className="rounded-md p-2 text-slate-700 hover:bg-slate-100 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <Icon name="menu" className="h-6 w-6" />
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-200 px-4 pb-5 pt-2 lg:hidden" aria-label="Mobile">
          {links.map(([h, t]) => (
            <Link key={h} href={h} className={`block border-b border-slate-100 py-3 text-base ${path === h ? "font-semibold text-slate-900" : "text-slate-700"}`}>{t}</Link>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-3 [&>*]:w-full [&>*:only-child]:col-span-2">{actions}</div>
        </nav>
      )}
    </header>
  );
}
