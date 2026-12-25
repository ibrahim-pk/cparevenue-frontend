import Link from "next/link";
import Brand from "../Brand";
import type { Site } from "@/lib/site";

/** Contact details come from Admin → Settings; empty ones are left out. */
export default function Footer({ site }: { site: Site }) {
  return (
    <footer className="bg-brand-900 text-sm text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 md:grid-cols-4">
        <div className="sm:col-span-2">
          <Brand name={site.siteName} light />
          <p className="mt-4 max-w-sm leading-relaxed text-slate-400">An affiliate network for CPA, CPL and CPS offers. We review every publisher and every offer before money changes hands.</p>
        </div>
        <div>
          <div className="mb-4 font-semibold text-white">Network</div>
          <ul className="space-y-2.5">
            <li><Link href="/register" className="hover:text-white">Become a publisher</Link></li>
            <li><Link href="/register-advertiser" className="hover:text-white">Become an advertiser</Link></li>
            <li><Link href="/login" className="hover:text-white">Login</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-4 font-semibold text-white">Contact</div>
          <ul className="space-y-2.5">
            {site.address && <li className="whitespace-pre-line text-slate-400">{site.address}</li>}
            {site.supportEmail && <li><a href={`mailto:${site.supportEmail}`} className="break-all hover:text-white">{site.supportEmail}</a></li>}
            {site.telegram && <li><a href={site.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Telegram</a></li>}
            <li><Link href="/contact" className="hover:text-white">Contact form</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} {site.siteName}. All rights reserved.</span>
          <span className="flex gap-5"><Link href="/terms" className="hover:text-white">Terms</Link><Link href="/privacy" className="hover:text-white">Privacy</Link></span>
        </div>
      </div>
    </footer>
  );
}
