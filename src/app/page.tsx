import Link from "next/link";
import type { ReactNode } from "react";
import Public from "@/components/home/Public";
import { getSite, getTopOffers, type PublicOffer } from "@/lib/site";
import { usd } from "@/lib/format";

const chips = [["⚡", "Hand-reviewed offers"], ["📈", "Real-time tracking"], ["💸", "Fast payouts"], ["🔌", "Postback API"]];
const verticals = [
  ["🛒", "E-commerce", "Physical and digital products with sales-based payouts."],
  ["💳", "Finance & Insurance", "High-value leads for quotes, cards and loans."],
  ["🎮", "Gaming & Apps", "Installs, sign-ups and in-app actions."],
  ["🌿", "Health & Wellness", "Lifestyle brands and subscriptions."],
  ["🎁", "Sweepstakes", "Simple entries with fast lead flow."],
  ["💻", "Software & SaaS", "Trials and subscriptions from software brands."],
];
const platform = [
  ["🔗", "Tracking links", "A ready link for every offer. Add sub-IDs to see which source earns."],
  ["🔌", "Server postbacks", "Advertisers confirm leads and sales server to server. No pixels to break."],
  ["📊", "Live reports", "Clicks, conversions and earnings by day and by offer."],
  ["🛡️", "Reviewed traffic", "Publishers, offers and every conversion are checked before money moves."],
];
const unit = { CPL: "per lead", CPS: "per sale", CPA: "per action" } as const;
const bars = [35, 45, 40, 62, 52, 75, 68, 82, 72, 86];

function Head({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-slate-400">{sub}</p>}
    </div>
  );
}
const Section = ({ children, className = "" }: { children: ReactNode; className?: string }) =>
  <section className={`mx-auto max-w-6xl px-4 py-20 sm:py-24 ${className}`}>{children}</section>;
const Tick = ({ children }: { children: ReactNode }) =>
  <li className="flex gap-2.5"><span className="text-slate-400" aria-hidden>✓</span>{children}</li>;

function OfferCard({ o, hidden = false }: { o: PublicOffer; hidden?: boolean }) {
  const where = o.countries.length ? o.countries.slice(0, 3).join(" · ") + (o.countries.length > 3 ? ` +${o.countries.length - 3}` : "") : "Worldwide";
  return (
    <div className="w-72 shrink-0 pr-6">
      <div className="glass p-5">
        <div className="flex items-center justify-between text-xs">
          <span className="rounded-full bg-violet-500/20 px-2.5 py-1 font-semibold text-violet-200">{o.payoutType}</span>
          <span className="text-slate-400">{where}</span>
        </div>
        <h3 className="mt-4 truncate font-semibold text-white" title={o.name}>{o.name}</h3>
        <div className="mt-1 bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-3xl font-extrabold text-transparent">{usd(o.payoutCents)}</div>
        <div className="text-xs text-slate-500">{unit[o.payoutType] ?? "per action"}</div>
        <Link href="/register" tabIndex={hidden ? -1 : undefined} className="btn-glow mt-5 w-full">Promote</Link>
      </div>
    </div>
  );
}

export default async function Home() {
  const [site, offers] = await Promise.all([getSite(), getTopOffers()]);
  // repeat short lists so the scrolling row is always wider than the screen
  const row: PublicOffer[] = [];
  while (offers.length && row.length < 6) row.push(...offers);
  // numbers come from Admin → Settings; an empty one is left out rather than invented
  const strengths = ([
    [site.statYears, "Years online\nconsumer experience"],
    [site.statOffers, "Top industry\nCPA offers"],
    [site.statAffiliates, "Active\naffiliates"],
    ["24/7", "Support\navailable 24/7"],
  ] as [string, string][]).filter(([v]) => v);
  const faq = [
    ["How long does approval take?", "We usually review applications within 24-48 business hours. Adding a Telegram or Skype ID speeds up the interview."],
    ["What is the minimum payout?", `The minimum payout is ${usd(site.minPayoutCents)}. Request it from your dashboard once your approved balance passes it, and get paid by wire, PayPal or crypto.`],
    ["Is incentivized traffic allowed?", "Only on offers that are marked as allowing it. Sending incentivized traffic to other offers can lead to suspension."],
    ["How do advertisers track results?", "Each offer has a private server-to-server postback URL. The advertiser calls it with our click id and their own transaction id; each transaction counts once and the payout always comes from the offer."],
  ];

  return (
    <Public>
      <div className="bg-[#05070f] text-slate-300">
        {/* hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -left-40 -top-24 h-[34rem] w-[34rem] rounded-full bg-teal-500/25 blur-[120px]" />
            <div className="absolute -right-32 top-10 h-[32rem] w-[32rem] rounded-full bg-violet-600/30 blur-[120px]" />
            <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-pink-600/25 blur-[110px]" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top_left,black_30%,transparent_75%)]" />
          </div>
          <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 pb-24 pt-16 sm:pt-24 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden />Now accepting publishers and advertisers
              </span>
              <h1 className="mt-6 bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 bg-clip-text pb-2 text-5xl font-extrabold leading-[1.05] tracking-tight text-transparent sm:text-6xl lg:text-7xl">{site.tagline}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300">
                Turn traffic into income with <b className="font-semibold text-white">CPA, CPL and CPS offers</b> that are checked before they go live, tracked in real time and paid out fast.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/register" className="btn-glow px-6 py-3">Become an Affiliate</Link>
                <Link href="/register-advertiser" className="btn-line px-6 py-3">I&apos;m an Advertiser</Link>
              </div>
              <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {chips.map(([e, t]) => <li key={t} className="glass px-4 py-3 text-sm text-slate-200"><span aria-hidden>{e} </span>{t}</li>)}
              </ul>
            </div>

            {/* a picture of the dashboard, not live numbers */}
            <div className="glass relative p-5 shadow-2xl shadow-violet-950/50 backdrop-blur-sm sm:p-6" role="img" aria-label="Illustration of the publisher dashboard">
              <div aria-hidden>
                <div className="flex items-center justify-between text-sm"><span className="font-semibold text-white">Dashboard</span><span className="text-xs text-slate-500">Illustration</span></div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  {[["Clicks", "▮▮▮▮"], ["Leads", "▮▮▮"], ["Earnings", "$$$"]].map(([l, v]) => (
                    <div key={l} className="rounded-xl bg-white/5 px-2 py-3"><div className="text-[10px] uppercase tracking-wider text-slate-400">{l}</div><div className="mt-1 font-bold text-white">{v}</div></div>
                  ))}
                </div>
                <div className="mt-4 flex h-40 items-end gap-2 rounded-xl bg-white/5 p-4 sm:h-48 sm:gap-3">
                  {bars.map((b, i) => <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-violet-600 to-cyan-400" style={{ height: `${b}%` }} />)}
                </div>
                <ul className="mt-4 space-y-2 text-sm">
                  {[["bg-emerald-400", "New conversion approved"], ["bg-cyan-400", "Payout request paid"], ["bg-pink-400", "Offer went live"]].map(([c, t]) => (
                    <li key={t} className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2 text-slate-300"><span className={`h-2 w-2 rounded-full ${c}`} />{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* strengths: real figures from Settings, topped up with facts true for any account */}
        <section className="relative overflow-hidden border-y border-white/5 bg-[#0b1020]">
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/4 [mask-image:linear-gradient(to_top,black,transparent)]" aria-hidden>
            <div className="absolute inset-x-[-50%] bottom-[-40%] h-[140%] bg-[linear-gradient(rgba(148,163,184,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.12)_1px,transparent_1px)] bg-[size:44px_44px] [transform:perspective(700px)_rotateX(62deg)]" />
          </div>
          <div className="relative mx-auto max-w-6xl px-4 py-20 sm:py-24">
            <div className="text-sm font-medium text-cyan-300">{site.siteName}</div>
            <div className="mt-3 h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-violet-500" aria-hidden />
            <h2 className="mt-6 text-4xl font-light tracking-tight text-white sm:text-6xl">Our Strengths</h2>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
              {strengths.map(([v, l]) => (
                <div key={l} className="flex flex-col-reverse">
                  <dt className="mt-4 whitespace-pre-line text-sm leading-relaxed text-slate-300">{l}</dt>
                  <dd>
                    <div className="bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400 bg-clip-text text-4xl font-light text-transparent sm:text-6xl">{v}</div>
                    <div className="mt-4 h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-violet-500" aria-hidden />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* verticals */}
        <Section>
          <Head eyebrow="Verticals" title="Pick the niche that fits your traffic" sub="Browse offers by category once your account is approved." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {verticals.map(([e, t, d]) => (
              <div key={t} className="glass p-6 transition hover:border-white/20">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-cyan-500/30 to-violet-600/30 text-2xl" aria-hidden>{e}</span>
                <h3 className="mt-5 text-lg font-bold text-white">{t}</h3>
                <p className="mt-2 text-sm text-slate-400">{d}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* top offers: only real live offers; hidden when there are none */}
        {row.length > 0 && (
          <section className="border-y border-white/5 bg-[#070b1f] py-20 sm:py-24">
            <div className="px-4"><Head eyebrow="Top offers" title="Best-paying offers right now" sub="Real offers from our network, sorted by payout." /></div>
            <div className="group mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:overflow-x-auto">
              <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
                <div className="flex">{row.map((o, i) => <OfferCard key={i} o={o} />)}</div>
                <div className="flex motion-reduce:hidden" aria-hidden>{row.map((o, i) => <OfferCard key={i} o={o} hidden />)}</div>
              </div>
            </div>
          </section>
        )}

        {/* become an affiliate */}
        <Section className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="text-sm font-medium text-cyan-300">Affiliates</div>
            <div className="mt-3 h-0.5 w-16 bg-gradient-to-r from-cyan-400 to-violet-500" aria-hidden />
            <h2 className="mt-6 text-4xl font-light leading-tight tracking-tight text-white sm:text-6xl">Become an<br />Affiliate</h2>
            <p className="mt-6 max-w-lg leading-relaxed text-slate-400">
              It starts with listening: what you promote, where your traffic comes from and what you need to grow. Once you are approved, a real person looks after your account, answers your questions and helps you find the offers that fit.
            </p>
            <Link href="/register" className="btn-glow mt-8 w-full px-10 py-3 sm:w-auto">Sign up</Link>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/team.png" alt="Two people working on laptops in a bright office" width={795} height={533} loading="lazy"
            className="w-full rounded-2xl border border-white/10 object-cover shadow-2xl shadow-violet-950/40" />
        </Section>

        {/* platform */}
        <Section>
          <Head eyebrow="Platform" title="Everything you need to scale" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {platform.map(([e, t, d]) => (
              <div key={t} className="glass p-6">
                <div className="text-3xl" aria-hidden>{e}</div>
                <h3 className="mt-4 font-bold text-white">{t}</h3>
                <p className="mt-2 text-sm text-slate-400">{d}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* how it works */}
        <Section>
          <Head eyebrow="How it works" title="From application to payout in three steps" />
          <div className="relative mt-14">
          <div className="absolute left-[16.6%] right-[16.6%] top-7 hidden h-px bg-gradient-to-r from-violet-500/0 via-violet-500/60 to-violet-500/0 md:block" aria-hidden />
          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
            {[
              ["Apply", "Send a short application. We review it by hand, usually within 24-48 business hours."],
              ["Promote", "Pick an offer, copy your tracking link and send traffic."],
              ["Get paid", `Approved earnings go to your balance. Request a payout once you pass the minimum. The minimum is ${usd(site.minPayoutCents)}.`],
            ].map(([t, d], i) => (
              <li key={t} className="relative text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-violet-600 text-lg font-bold text-white shadow-[0_0_30px_-4px_rgba(139,92,246,0.8)]">{i + 1}</span>
                <h3 className="mt-5 text-lg font-bold text-white">{t}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-slate-400">{d}</p>
              </li>
            ))}
          </ol>
          </div>
        </Section>

        {/* not an affiliate: advertisers and agencies */}
        <section className="relative overflow-hidden border-y border-white/5 bg-[#0a0a1f]">
          <div className="pointer-events-none absolute inset-0 opacity-40 [background:repeating-radial-gradient(ellipse_at_30%_40%,transparent_0,transparent_22px,rgba(34,211,238,0.18)_23px,transparent_24px)] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" aria-hidden />
          <div className="relative mx-auto max-w-5xl px-4 py-20 sm:py-24">
            <div className="mx-auto max-w-xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-cyan-300 sm:text-4xl">Not an Affiliate?</h2>
              <p className="mt-3 text-sm text-slate-300">Don&apos;t get lost at sea. {site.siteName} also works with brands that want customers and teams that bring traffic at scale.</p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="flex flex-col rounded-2xl border-2 border-cyan-400/60 bg-gradient-to-br from-indigo-950 via-indigo-800 to-blue-700 p-7 sm:p-8">
                <h3 className="text-2xl font-extrabold text-cyan-300 sm:text-3xl">I&apos;m an Advertiser</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-100">
                  Pay only when a lead or sale happens. Every publisher is vetted before they can promote you, every conversion is confirmed by your own server, and you follow spend and results in your dashboard.
                </p>
                <ul className="mt-5 space-y-2 text-sm text-slate-100">
                  <Tick>Pay-per-action: no risk on clicks</Tick><Tick>Real-time tracking and ROI reports</Tick>
                </ul>
                <Link href="/register-advertiser" className="btn-glow mt-8 self-start rounded-full px-7 py-3 text-xs uppercase tracking-wider">Promote with us</Link>
              </div>
              <div className="flex flex-col rounded-2xl border-2 border-cyan-400/60 bg-gradient-to-br from-violet-900 via-fuchsia-800 to-purple-700 p-7 sm:p-8">
                <h3 className="text-2xl font-extrabold text-cyan-300 sm:text-3xl">I represent an agency or a media-buying team</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-100">
                  Running traffic for several brands, or buying media at volume? Tell us what you need and we will work out the right setup with you, for your clients or for your own campaigns.
                </p>
                <Link href="/contact" className="btn-glow mt-8 self-start rounded-full px-7 py-3 text-xs uppercase tracking-wider">Talk to us</Link>
              </div>
            </div>
          </div>
        </section>

        {/* faq */}
        <Section className="max-w-3xl">
          <Head eyebrow="FAQ" title="Questions, answered" />
          <div className="mt-12 space-y-4">
            {faq.map(([q, a]) => (
              <details key={q} className="glass group px-5 py-5 sm:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white [&::-webkit-details-marker]:hidden">
                  {q}<span className="text-xl leading-none text-cyan-300 transition group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{a}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* closing call to action */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute left-[15%] top-0 h-80 w-80 rounded-full bg-violet-600/30 blur-[110px]" />
            <div className="absolute bottom-0 right-[15%] h-80 w-80 rounded-full bg-teal-500/25 blur-[110px]" />
          </div>
          <div className="relative mx-auto max-w-3xl px-4 py-24 text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Ready to <span className="bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 bg-clip-text text-transparent">scale</span>?
            </h2>
            <p className="mt-4 text-slate-300">Join in minutes. We reply to every application.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/register" className="btn-glow px-6 py-3">Become an Affiliate</Link>
              <Link href="/register-advertiser" className="btn-line px-6 py-3">Become an Advertiser</Link>
            </div>
          </div>
        </section>
      </div>
    </Public>
  );
}
