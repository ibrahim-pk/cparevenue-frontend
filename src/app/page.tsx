import Link from "next/link";
import Public from "@/components/home/Public";
import { Icon, type IconName } from "@/components/home/icons";
import { getSite } from "@/lib/site";
import { usd } from "@/lib/format";

const publisher: [IconName, string, string][] = [
  ["bolt", "Fast approval", "Apply once and we review every application by hand, usually within 24-48 business hours."],
  ["cash", "Weekly payments", "Get paid by wire, PayPal or crypto. Request a payout whenever your balance passes the minimum."],
  ["shield", "Fraud protection", "We vet traffic and verify every conversion, so honest publishers are never paid less because of bad actors."],
  ["sparkles", "Exclusive offers", "Access CPA, CPL and CPS offers from advertisers who are reviewed before they go live."],
];
const why: [IconName, string, string][] = [
  ["link", "Smart tracking links", "Every offer gives you a ready tracking link with sub-ID support, so you can see which source earns."],
  ["code", "Postback integration", "Advertisers confirm sales and leads with a server-to-server postback. No pixels to break."],
  ["users", "Dedicated support", "A real person reviews your account and answers your questions."],
];
const perks = ["Pay-per-action: no risk on clicks", "Publisher vetting before they can promote you", "Real-time tracking and ROI reports"];

/** The last two words of the tagline go on their own line in the gradient. */
function Headline({ text }: { text: string }) {
  const w = text.trim().split(/\s+/);
  const cut = w.length >= 3 ? w.length - 2 : w.length;
  return (
    <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white md:text-7xl">
      {w.slice(0, cut).join(" ")}
      {cut < w.length && <><br /><span className="bg-gradient-to-r from-sky-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent">{w.slice(cut).join(" ")}</span></>}
    </h1>
  );
}

export default async function Home() {
  const site = await getSite();
  const real = ([[site.statPaid, "Paid to publishers"], [site.statOffers, "Active offers"], [site.statCountries, "Countries"]] as const).filter(([v]) => v);
  // without real figures from Settings, show facts that are true for any network
  const stats: (readonly [string, string])[] = real.length ? real : [[usd(site.minPayoutCents), "Minimum payout"], ["24-48h", "Application review"], ["CPA · CPL · CPS", "Payout models"]];
  const faq = [
    ["How long does the application process take?", "We usually review applications within 24-48 business hours. Adding a Telegram or Skype ID speeds up the interview."],
    ["What is the minimum payout?", `The minimum payout is ${usd(site.minPayoutCents)}. Request a payout from your dashboard whenever your approved balance passes it.`],
    ["Is incentivized traffic allowed?", "Only on offers that are marked as allowing it. Sending incentivized traffic to other offers can lead to suspension."],
  ];
  return (
    <Public>
      {/* hero */}
      <section className="relative overflow-hidden bg-[#0f172a]">
        <div className="pointer-events-none absolute -right-40 top-16 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.35),rgba(14,165,233,0.15)_45%,transparent_70%)]" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 py-24 md:py-32 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-sky-400">Performance marketing network</span>
            <div className="mt-6"><Headline text={site.tagline} /></div>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-400">
              A performance marketing network that connects publishers with advertisers on pay-per-action deals.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/register" className="btn bg-white px-7 py-3.5 text-slate-900 hover:bg-slate-100">Become an Affiliate</Link>
              <Link href="/register-advertiser" className="btn border border-white/10 bg-slate-800 px-7 py-3.5 text-white hover:bg-slate-700">Become an Advertiser</Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm lg:ml-auto lg:w-[28rem]">
            <div className="flex items-center justify-between text-xs font-medium uppercase tracking-widest text-slate-400">
              Network at a glance <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden />
            </div>
            <dl className="mt-6 space-y-6">
              {stats.map(([v, l]) => (
                <div key={l}><dt className="sr-only">{l}</dt><dd className="text-3xl font-bold text-white">{v}</dd><div className="text-sm text-slate-400">{l}</div></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* publishers */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <h2 className="text-center text-4xl font-extrabold tracking-tight text-slate-900">For <span className="text-sky-500">Publishers</span></h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">Turn your traffic into steady income with offers that convert, tracking you can trust and payments on time.</p>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {publisher.map(([i, t, d]) => (
              <div key={t} className="rounded-2xl border border-slate-100 bg-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-lg">
                <Icon name={i} className="h-7 w-7 text-sky-500" />
                <h3 className="mt-6 text-lg font-bold text-slate-900">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* advertisers */}
      <section className="bg-[#0f172a]">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-24 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/team.png" alt="Two people working at laptops in an office" width={795} height={533} loading="lazy" className="w-full rounded-3xl object-cover shadow-2xl" />
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight text-white">Scale your brand with <span className="text-sky-400">verified leads</span></h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-400">Pay only when a lead or sale happens. Every publisher is vetted, every conversion is tracked, and you see your results in real time.</p>
            <ul className="mt-8 space-y-4 text-slate-200">
              {perks.map((p) => <li key={p} className="flex items-center gap-3"><Icon name="check" className="h-5 w-5 shrink-0 text-sky-400" />{p}</li>)}
            </ul>
            <Link href="/register-advertiser" className="btn mt-10 bg-sky-600 px-8 py-4 text-white shadow-[0_10px_30px_-5px_rgba(2,132,199,0.6)] hover:bg-sky-500">Launch My Campaign</Link>
          </div>
        </div>
      </section>

      {/* why us */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-24">
          <h2 className="text-center text-4xl font-extrabold tracking-tight text-slate-900">Why {site.siteName}?</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {why.map(([i, t, d]) => (
              <div key={t} className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-sky-500 shadow-sm"><Icon name={i} className="h-6 w-6" /></span>
                <div><h3 className="text-lg font-bold text-slate-900">{t}</h3><p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* faq */}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-24">
          <h2 className="text-center text-4xl font-extrabold tracking-tight text-slate-900">Frequently Asked Questions</h2>
          <div className="mt-12 space-y-5">
            {faq.map(([q, a]) => (
              <details key={q} open className="group rounded-2xl bg-slate-50 p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {q}<Icon name="plus" className="h-5 w-5 shrink-0 text-sky-500 transition group-open:rotate-45" />
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </Public>
  );
}
