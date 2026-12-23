import Link from "next/link";
import Brand from "../Brand";
import type { Site } from "@/lib/site";

/** Contact details come from Admin → Settings; empty ones are left out. */
export default function Footer({ site }: { site: Site }) {
  return (
    <footer className="border-t border-white/5 bg-[#03050c] text-sm text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 md:grid-cols-3">
        <div className="sm:col-span-2 md:col-span-1">
          <Brand name={site.siteName} light />
          <p className="mt-4 max-w-xs leading-relaxed">Performance marketing that connects publishers with advertisers on CPA, CPL and CPS deals.</p>
        </div>
        <div>
          <div className="mb-4 font-semibold text-white">Network</div>
          <ul className="space-y-3">
            <li><Link href="/register" className="hover:text-white">Become a publisher</Link></li>
            <li><Link href="/register-advertiser" className="hover:text-white">Become an advertiser</Link></li>
            <li><Link href="/login" className="hover:text-white">Login</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-4 font-semibold text-white">Contact</div>
          <ul className="space-y-3">
            {site.address && <li className="whitespace-pre-line">{site.address}</li>}
            {site.supportEmail && <li><a href={`mailto:${site.supportEmail}`} className="break-all hover:text-white">{site.supportEmail}</a></li>}
            {site.telegram && <li><a href={site.telegram} target="_blank" rel="noopener noreferrer" className="hover:text-white">Telegram</a></li>}
            <li><Link href="/contact" className="hover:text-white">Contact form</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/5 px-4 py-5 text-center text-xs text-slate-500">© {new Date().getFullYear()} {site.siteName}. All rights reserved.</div>
    </footer>
  );
}
