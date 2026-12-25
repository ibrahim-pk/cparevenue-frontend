"use client";
import Link from "next/link";
import { useState, type FormEvent, type ReactNode, type InputHTMLAttributes } from "react";
import { api } from "@/lib/api";
import { ErrorBox } from "./ui";

const EXP = {
  publisher: ["Beginner (under 6 months)", "Intermediate (1-2 years)", "Professional (3+ years)"],
  advertiser: ["Beginner (under 1 year)", "Intermediate (1-3 years)", "Professional (3+ years)"],
};
const MESSENGERS = [["telegram", "Telegram", "@username"], ["skype", "Skype", "Skype ID"], ["whatsapp", "WhatsApp", "WhatsApp number"]] as const;

/** Numbered block with a small blue caption, as on the application pages. */
function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-brand-600">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-50 text-[11px] text-brand-600">{n}</span>{title}
      </h2>
      {children}
    </section>
  );
}
/** Placeholder-only input; the placeholder doubles as the accessible name. */
const In = ({ placeholder, ...p }: InputHTMLAttributes<HTMLInputElement> & { placeholder: string }) =>
  <input {...p} placeholder={placeholder} aria-label={placeholder} className={`soft ${p.className ?? ""}`} />;

export default function ApplyForm({ role, title, subtitle }: { role: "publisher" | "advertiser"; title: string; subtitle: string }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<"active" | "pending" | null>(null);
  const [messenger, setMessenger] = useState<(typeof MESSENGERS)[number][0]>("telegram");
  const adv = role === "advertiser";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    if (v("password") !== v("password2")) return setErr("The two passwords do not match");
    setBusy(true); setErr("");
    try {
      const body: any = {
        name: v("name"), email: v("email"), password: String(f.get("password")), entityType: v("entityType"),
        company: v("company"), website: v("website"), country: v("country"), phone: v("phone"),
        telegram: "", skype: "", whatsapp: "", [messenger]: v("handle"),
        experience: v("experience"), about: v("about"), agree: f.get("agree") === "on",
      };
      if (!adv) body.trafficSources = v("trafficSources");
      const r = await api<{ status: "active" | "pending" }>(`/auth/register/${role}`, "POST", body);
      setDone(r.status);
      window.scrollTo({ top: 0 });
    } catch (e: any) { setErr(e.message); } finally { setBusy(false); }
  }

  return (
    <div className="form-card mx-auto max-w-3xl">
      <div className="form-head">
        <h1 className="text-2xl font-extrabold">{title}</h1>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>

      {done ? (
        <div className="p-10 text-center">
          <h2 className="text-xl font-bold text-slate-900">{done === "active" ? "You are in!" : "Application received"}</h2>
          <p className="mt-2 text-sm text-slate-600">
            {done === "active" ? "Your account is ready." : "We will review it and reply within 24-48 business hours. A Telegram or Skype ID speeds up the interview."}
          </p>
          <Link href="/login" className="btn-primary mt-6">Go to login</Link>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-9 p-6 sm:p-9">
          <Step n={1} title="General info">
            <select name="entityType" required defaultValue="" aria-label="Legal entity type" className="soft">
              <option value="" disabled>Legal entity type</option>
              {["Individual", "Partnership", "Corporation", "LLC", "Other"].map((x) => <option key={x}>{x}</option>)}
            </select>
            <div className="grid gap-4 sm:grid-cols-2">
              <In name="name" placeholder="Full name" required maxLength={100} autoComplete="name" />
              <In name="company" placeholder={adv ? "Company name" : "Company (optional)"} required={adv} maxLength={150} autoComplete="organization" />
            </div>
            <In name="website" type="url" placeholder="Website / social media URL" maxLength={300} />
            <In name="country" placeholder="Country" maxLength={80} autoComplete="country-name" />
          </Step>

          <Step n={2} title="Contact info">
            <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr]">
              <In name="phone" type="tel" placeholder="Mobile number (with country code)" maxLength={30} autoComplete="tel" />
              <select value={messenger} onChange={(e) => setMessenger(e.target.value as any)} aria-label="Messenger" className="soft sm:w-36">
                {MESSENGERS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}
              </select>
              <In name="handle" placeholder={MESSENGERS.find(([k]) => k === messenger)![2]} maxLength={100} />
            </div>
          </Step>

          <Step n={3} title={adv ? "Offer info" : "Traffic info"}>
            {!adv && <textarea name="trafficSources" rows={3} maxLength={500} placeholder="Traffic sources (for example Facebook ads, SEO, email, native)" aria-label="Traffic sources" className="soft" />}
            <select name="experience" required defaultValue="" aria-label={adv ? "Advertising experience" : "Affiliate experience"} className="soft">
              <option value="" disabled>{adv ? "Advertising experience" : "Affiliate experience"}</option>
              {EXP[role].map((x) => <option key={x}>{x}</option>)}
            </select>
          </Step>

          <Step n={4} title="Account info">
            <In name="email" type="email" placeholder="Email address" required autoComplete="email" maxLength={200} />
            <div className="grid gap-4 sm:grid-cols-2">
              <In name="password" type="password" placeholder="Password (at least 8 characters)" required minLength={8} maxLength={100} autoComplete="new-password" />
              <In name="password2" type="password" placeholder="Repeat password" required minLength={8} maxLength={100} autoComplete="new-password" />
            </div>
          </Step>

          <Step n={5} title="Others">
            <textarea name="about" rows={4} maxLength={1000} placeholder={adv ? "Tell us about the offers you want to run (optional)" : "Additional information (optional)"} aria-label="Additional information" className="soft" />
          </Step>

          <label className="flex items-start gap-3 rounded-lg bg-slate-50 p-4 text-sm text-slate-700">
            <input name="agree" type="checkbox" required className="mt-0.5 h-4 w-4" />
            <span>I certify that the information provided is accurate and I agree to the <Link href="/terms" className="font-semibold text-brand-600 underline" target="_blank">{adv ? "Advertiser Terms" : "Terms & Conditions"}</Link>.</span>
          </label>

          {err && <ErrorBox text={err} />}
          <button className="btn-cta" disabled={busy}>{busy ? "Sending…" : "Submit application"}</button>
          <p className="text-center text-sm text-slate-500">Already have an account? <Link href="/login" className="font-semibold text-brand-600">Login now</Link></p>
        </form>
      )}
    </div>
  );
}
