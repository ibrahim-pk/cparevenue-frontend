import Link from "next/link";
import Brand from "../Brand";
import { Icon } from "./icons";
import type { Site } from "@/lib/site";

const head = "mb-4 text-xs font-semibold uppercase tracking-widest text-sky-400";

/** Contact details come from Admin → Settings; empty ones are left out. */
export default function Footer({ site }: { site: Site }) {
  return (
    <footer className="bg-[#020617] text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="text-sm">
          <Brand name={site.siteName} light />
          {site.address && <p className="mt-5 whitespace-pre-line">{site.address}</p>}
          <p className="mt-5 leading-relaxed">Performance marketing that connects publishers with advertisers on CPA, CPL and CPS deals.</p>
          {site.telegram && (
            <a href={site.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram"
              className="mt-5 grid h-9 w-9 place-items-center rounded-full bg-slate-800 text-white hover:bg-sky-600">
              <Icon name="send" className="h-4 w-4" />
            </a>
          )}
        </div>
        <div className="text-sm">
          <div className={head}>For publishers</div>
          <ul className="space-y-3">
            <li><Link href="/register" className="hover:text-white">Sign up as affiliate</Link></li>
            <li><Link href="/login" className="hover:text-white">Login</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className={head}>For advertisers</div>
          <ul className="space-y-3">
            <li><Link href="/register-advertiser" className="hover:text-white">Sign up as advertiser</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className={head}>Support &amp; contact</div>
          <ul className="space-y-3">
            {site.supportEmail && (
              <li><a href={`mailto:${site.supportEmail}`} className="flex items-center gap-2 hover:text-white"><Icon name="envelope" className="h-4 w-4" />{site.supportEmail}</a></li>
            )}
            <li><Link href="/contact" className="hover:text-white">Contact form</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/5 px-4 py-6 text-xs text-slate-500">
        <span>© {new Date().getFullYear()} {site.siteName}. All rights reserved.</span>
        <span className="flex gap-4"><Link href="/terms" className="hover:text-white">Terms</Link><Link href="/privacy" className="hover:text-white">Privacy</Link></span>
      </div>
    </footer>
  );
}
