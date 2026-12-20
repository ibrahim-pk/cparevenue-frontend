"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/lib/store";
import Brand from "../Brand";
import { Icon, type IconName } from "./icons";

const links: [string, string, IconName][] = [["/", "Home", "home"], ["/register", "Publisher", "users"], ["/register-advertiser", "Advertiser", "megaphone"], ["/contact", "Contact", "envelope"]];

/** Dark top bar with icon links; the current page shows its label in amber. */
export default function Nav({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const me = useStore((s) => s.me);
  const dash: [string, string, IconName] = me ? [`/${me.role}`, "Dashboard", "dashboard"] : ["/login", "Login", "login"];
  const item = ([h, t, i]: [string, string, IconName]) => {
    const on = path === h;
    return (
      <Link key={h} href={h} title={t} aria-label={t} aria-current={on ? "page" : undefined}
        className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs font-semibold transition ${on ? "text-amber-400" : "text-slate-400 hover:text-white"}`}>
        <Icon name={i} className="h-5 w-5" />
        {on && <span>{t}</span>}
      </Link>
    );
  };
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0f172a]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Brand name={name} light />
        <nav className="hidden items-center md:flex" aria-label="Main">
          {links.map(item)}
          <span className="mx-3 h-8 w-px bg-white/10" aria-hidden />
          {item(dash)}
        </nav>
        <button className="rounded-md p-2 text-slate-300 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <Icon name="menu" className="h-6 w-6" />
        </button>
      </div>
      {open && (
        <nav className="border-t border-white/5 px-4 pb-3 md:hidden" aria-label="Mobile">
          {[...links, dash].map(([h, t, i]) => (
            <Link key={h} href={h} onClick={() => setOpen(false)} className={`flex items-center gap-3 py-2.5 text-sm font-medium ${path === h ? "text-amber-400" : "text-slate-300"}`}>
              <Icon name={i} className="h-5 w-5" />{t}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
