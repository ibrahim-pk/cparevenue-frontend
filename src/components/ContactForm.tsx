"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { api } from "@/lib/api";
import { ErrorBox } from "@/components/ui";
import { Icon } from "@/components/home/icons";

/** Support card (email from Settings) and a message form whose messages land in Admin → Messages. */
export default function ContactForm({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const [err, setErr] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy"); setErr("");
    try {
      await api("/public/contact", "POST", { name: String(f.get("name")), email: String(f.get("email")), subject: String(f.get("subject")), message: String(f.get("message")) });
      setState("sent");
    } catch (e: any) { setErr(e.message); setState("idle"); }
  }
  return (
    <div className="bg-slate-100 px-4 py-14">
      <div className="mx-auto max-w-xl space-y-6">
        <div className="form-card p-8 text-center sm:p-10">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600"><Icon name="envelope" className="h-7 w-7" /></span>
          <h1 className="mt-5 text-2xl font-extrabold uppercase tracking-wide text-slate-900">Get in touch</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">Have questions about your account, offers or payouts? Our support team is ready to help. Write to us or send a message below.</p>
          {email && (
            <div className="mt-7 rounded-xl border border-brand-100 bg-brand-50/60 px-5 py-5">
              <div className="text-[11px] font-semibold uppercase tracking-widest text-slate-500">Official support email</div>
              <a href={`mailto:${email}`} className="mt-1 block break-all text-xl font-bold text-brand-600 hover:underline">{email}</a>
            </div>
          )}
          <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-slate-400">Average response time: 24-48 hours</p>
        </div>

        <div className="form-card p-8">
          {state === "sent" ? (
            <div className="text-center"><p className="font-semibold text-slate-900">Message sent</p><Link href="/" className="btn-ghost mt-4">Return to homepage</Link></div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-brand-600">Send us a message</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input name="name" required maxLength={100} placeholder="Name" aria-label="Name" className="soft" />
                <input name="email" type="email" required maxLength={200} placeholder="Email address" aria-label="Email address" className="soft" />
              </div>
              <input name="subject" maxLength={150} placeholder="Subject" aria-label="Subject" className="soft" />
              <textarea name="message" required maxLength={3000} rows={5} placeholder="Message" aria-label="Message" className="soft" />
              {err && <ErrorBox text={err} />}
              <button className="btn-cta" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send message"}</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
