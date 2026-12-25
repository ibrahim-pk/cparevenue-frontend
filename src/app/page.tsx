import Link from "next/link";
import type { ReactNode } from "react";
import Public from "@/components/home/Public";
import { Icon, type IconName } from "@/components/home/icons";
import { getSite, getTopOffers } from "@/lib/site";
import { usd } from "@/lib/format";

const unit = { CPL: "per lead", CPS: "per sale", CPA: "per action" } as const;
const verticals = [
  ["E-commerce", "Physical and digital products with sales-based payouts."],
  ["Finance & Insurance", "High-value leads for quotes, cards and loans."],
  ["Gaming & Apps", "Installs, sign-ups and in-app actions."],
  ["Health & Wellness", "Lifestyle brands and subscriptions."],
  ["Sweepstakes", "Simple entries with fast lead flow."],
  ["Software & SaaS", "Trials and subscriptions from software brands."],
];
const platform: [IconName, string, string][] = [
  ["link", "Tracking links", "A ready link for every offer. Add sub-IDs to see which source earns."],
  ["code", "Server postbacks", "Advertisers confirm leads and sales server to server. No pixels to break."],
  ["chart", "Live reports", "Clicks, conversions and earnings by day and by offer."],
  ["shield", "Reviewed traffic", "Publishers, offers and every conversion are checked before money moves."],
];

const Tick = ({ children }: { children: ReactNode }) => (
  <li className="flex gap-3"><Icon name="tick" className="mt-0.5 h-5 w-5 shrink-0 text-brand-700" />{children}</li>
);

export default async function Home() {
  const [site, offers] = await Promise.all([getSite(), getTopOffers()]);
  // numbers come from Admin → Settings; an empty one is left out rather than invented
  const strengths = ([
    [site.statYears, "Years online consumer experience"],
    [site.statOffers, "Top industry CPA offers"],
    [site.statAffiliates, "Active affiliates"],
    ["24/7", "Support"],
  ] as [string, string][]).filter(([v]) => v);
  const faq = [
    ["How long does approval take?", "We usually review applications within 24-48 business hours. Adding a Telegram or Skype ID speeds up the interview."],
    ["What is the minimum payout?", `${usd(site.minPayoutCents)}. Request a payout from your dashboard once your approved balance passes it. We pay by wire, PayPal or crypto.`],
    ["Is incentivized traffic allowed?", "Only on offers marked as allowing it. Sending incentivized traffic to other offers can lead to suspension."],
    ["How do advertisers track results?", "Each offer has a private server-to-server postback URL. The advertiser calls it with our click ID and their own transaction ID. Each transaction is counted once, and the payout always comes from the offer."],
  ];

  return (
    <Public>
      {/* hero */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="kicker">{site.tagline}</p>
            <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Performance marketing that pays on results.
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
              {site.siteName} connects publishers with advertisers on CPA, CPL and CPS offers. Every offer is checked before it goes live, every conversion is tracked, and publishers are paid on time.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className="btn-primary px-6 py-3">Join as a publisher</Link>
              <Link href="/register-advertiser" className="btn-outline px-6 py-3">I&apos;m an advertiser</Link>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/team.png" alt="Two people working on laptops in an office" width={795} height={533}
            className="w-full rounded-lg object-cover" />
        </div>
      </section>

      {/* our strengths */}
      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Our strengths</h2>
          <dl className="mt-6 grid grid-cols-2 gap-y-8 lg:grid-cols-4">
            {strengths.map(([v, l], i) => (
              <div key={l} className={`flex flex-col-reverse pr-4 ${i ? "lg:border-l lg:border-slate-200 lg:pl-8" : ""}`}>
                <dt className="mt-1 text-sm text-slate-600">{l}</dt>
                <dd className="text-4xl font-bold tracking-tight text-slate-900">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* verticals */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <p className="kicker">Verticals</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Pick the niche that fits your traffic</h2>
          <p className="mt-3 text-slate-600">Browse offers by category once your account is approved.</p>
          <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {verticals.map(([t, d]) => (
              <div key={t} className="bg-white p-6">
                <h3 className="font-semibold text-slate-900">{t}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* publishers: text with the illustration */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-2">
          <div>
            <p className="kicker">For publishers</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Become an affiliate</h2>
            <p className="mt-4 leading-relaxed text-slate-600">
              Tell us what you promote and where your traffic comes from. Once you are approved, a real person looks after your account and helps you find offers that fit.
            </p>
            <ul className="mt-6 space-y-3 text-slate-700">
              <Tick>Reviewed CPA, CPL and CPS offers</Tick>
              <Tick>Tracking links with sub-IDs and daily reports</Tick>
              <Tick>Payouts by wire, PayPal or crypto</Tick>
            </ul>
            <Link href="/register" className="btn-primary mt-8 px-6 py-3">Sign up</Link>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/cpa-scale.png" alt="A balance scale with a CPA money bag on one side and coins on the other" width={1536} height={1024} loading="lazy"
            className="mx-auto w-full max-w-lg" />
        </div>
      </section>

      {/* platform */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <p className="kicker">Platform</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">Everything you need to run campaigns</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {platform.map(([i, t, d]) => (
              <div key={t}>
                <span className="grid h-10 w-10 place-items-center rounded-md border border-slate-200 text-brand-700"><Icon name={i} className="h-5 w-5" /></span>
                <h3 className="mt-4 font-semibold text-slate-900">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* how it works */}
      <section className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">How it works</h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3">
            {[
              ["Apply", "Send a short application. We review it by hand, usually within 24-48 business hours."],
              ["Promote", "Pick an offer, copy your tracking link and send traffic. Add a sub-ID to see which source earns."],
              ["Get paid", `Approved earnings go to your balance. Request a payout once you pass ${usd(site.minPayoutCents)}.`],
            ].map(([t, d], i) => (
              <li key={t} className="border-t-2 border-brand-700 pt-5">
                <div className="text-sm font-semibold text-brand-700">Step {i + 1}</div>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* not an affiliate: advertisers and agencies */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-20">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Not an affiliate?</h2>
          <p className="mt-3 max-w-2xl text-slate-600">{site.siteName} also works with brands that want customers and with teams that bring traffic at scale.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="flex flex-col rounded-lg border border-slate-200 p-7 sm:p-8">
              <p className="kicker">For advertisers</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">I&apos;m an advertiser</h3>
              <p className="mt-3 leading-relaxed text-slate-600">You pay when a lead or sale happens, never for clicks. Publishers are vetted before they can promote you, and your own server confirms each conversion.</p>
              <ul className="mt-5 flex-1 space-y-3 text-sm text-slate-700">
                <Tick>Server-to-server postback, no pixels to break</Tick>
                <Tick>Spend and conversions in your dashboard</Tick>
                <Tick>Every offer reviewed before it goes live</Tick>
              </ul>
              <Link href="/register-advertiser" className="btn-primary mt-8 self-start px-6 py-3">Promote with us</Link>
            </div>
            <div className="flex flex-col rounded-lg border border-slate-200 p-7 sm:p-8">
              <p className="kicker">For agencies</p>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">I represent an agency or a media-buying team</h3>
              <p className="mt-3 flex-1 leading-relaxed text-slate-600">Running traffic for several brands, or buying media at volume? Tell us what you need and we will work out the right setup with you, for your clients or for your own campaigns.</p>
              <Link href="/contact" className="btn-outline mt-8 self-start px-6 py-3">Talk to us</Link>
            </div>
          </div>
        </div>
      </section>

      {/* top offers: real live offers only; hidden when there are none */}
      {offers.length > 0 && (
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-20">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900">Top offers</h2>
                <p className="mt-2 text-slate-600">Live offers in the network, highest payout first.</p>
              </div>
              <Link href="/register" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:underline">Sign up to promote <Icon name="arrow" className="h-4 w-4" /></Link>
            </div>
            <div className="mt-8 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[34rem] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr><th className="px-5 py-3 font-semibold">Offer</th><th className="px-5 py-3 font-semibold">Type</th><th className="px-5 py-3 font-semibold">Countries</th><th className="px-5 py-3 text-right font-semibold">Payout</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {offers.map((o) => (
                    <tr key={o.id}>
                      <td className="px-5 py-4 font-medium text-slate-900">{o.name}</td>
                      <td className="px-5 py-4 text-slate-600">{o.payoutType}</td>
                      <td className="px-5 py-4 text-slate-600">{o.countries.length ? o.countries.join(", ") : "All"}</td>
                      <td className="px-5 py-4 text-right"><span className="font-semibold text-slate-900">{usd(o.payoutCents)}</span> <span className="text-slate-500">{unit[o.payoutType] ?? "per action"}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      {/* faq */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-3">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900">Questions</h2>
            <p className="mt-3 text-slate-600">Something else? <Link href="/contact" className="font-semibold text-brand-700 hover:underline">Contact us</Link>.</p>
          </div>
          <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-2">
            {faq.map(([q, a]) => (
              <details key={q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {q}<Icon name="plus" className="h-5 w-5 shrink-0 text-slate-500 transition group-open:rotate-45" />
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* closing call to action */}
      <section className="bg-brand-700">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Ready to start?</h2>
            <p className="mt-2 text-blue-100">Apply in a few minutes. We reply to every application.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/register" className="btn bg-white px-6 py-3 text-brand-900 hover:bg-blue-50">Join as a publisher</Link>
            <Link href="/register-advertiser" className="btn border border-white/50 px-6 py-3 text-white hover:bg-white/10">I&apos;m an advertiser</Link>
          </div>
        </div>
      </section>
    </Public>
  );
}
