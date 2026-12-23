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
    ? <Link href={`/${me.role}`} className="btn-glow btn-sm px-5 py-2.5">Dashboard</Link>
    : <><Link href="/login" className="btn-line btn-sm px-5 py-2.5">Login</Link><Link href="/register" className="btn-glow btn-sm px-5 py-2.5">Join now</Link></>;

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#05070f]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5">
        <Brand name={name} light />
        <nav className="hidden items-center gap-8 text-sm font-medium lg:flex" aria-label="Main">
          {links.map(([h, t]) => (
            <Link key={h} href={h} aria-current={path === h ? "page" : undefined} className={path === h ? "text-white" : "text-slate-400 hover:text-white"}>{t}</Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">{actions}</div>
        <button className="rounded-lg p-2 text-slate-300 hover:bg-white/10 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <Icon name="menu" className="h-6 w-6" />
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/5 px-4 pb-5 pt-2 lg:hidden" aria-label="Mobile">
          {links.map(([h, t]) => (
            <Link key={h} href={h} className={`block rounded-lg px-3 py-3 text-base font-medium ${path === h ? "bg-white/5 text-white" : "text-slate-300"}`}>{t}</Link>
          ))}
          <div className="mt-3 grid grid-cols-2 gap-3 [&>*]:w-full [&>*:only-child]:col-span-2">{actions}</div>
        </nav>
      )}
    </header>
  );
}
