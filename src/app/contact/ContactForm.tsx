"use client";

import { useActionState } from "react";
import Link from "next/link";
import { contactAction, type ContactState } from "./actions";

const field =
  "w-full rounded-lg border border-line-200 bg-white px-4 py-3 text-sm text-navy-950 placeholder:text-slate-500 focus:border-royal-600 focus:outline-none";
const label = "block text-sm font-medium text-slate-500";

export default function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(contactAction, null);

  if (state?.ok) {
    return (
      <div className="rounded-xl2 border border-royal-600/40 bg-white p-8 text-center">
        <p className="font-display text-xl font-bold text-royal-600">Message sent.</p>
        <p className="mt-2 text-sm text-slate-500">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5">
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div>
        <label className={label} htmlFor="name">Name</label>
        <input id="name" name="name" required className={`mt-1.5 ${field}`} placeholder="Jordan Avery" />
      </div>
      <div>
        <label className={label} htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required className={`mt-1.5 ${field}`} placeholder="you@email.com" />
      </div>
      <div>
        <label className={label} htmlFor="message">Message</label>
        <textarea id="message" name="message" rows={5} required className={`mt-1.5 ${field}`} placeholder="How can we help?" />
      </div>
      <div>
        <label className={label} htmlFor="phone">
          Phone <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" className={`mt-1.5 ${field}`} placeholder="(555) 123-4567" />
      </div>
      <div className="flex gap-3">
        <input
          id="sms_consent"
          name="sms_consent"
          type="checkbox"
          value="yes"
          className="mt-1 h-4 w-4 shrink-0 rounded border-line-200 text-royal-600 focus:ring-royal-600"
        />
        <label htmlFor="sms_consent" className="text-xs leading-relaxed text-slate-500">
          By checking this box, you consent to receive text messages about your inquiry, scheduling a call, and
          appointment confirmations and reminders from NewStartMD at the number provided. Consent is not a condition
          of purchase. Message &amp; data rates may apply. Message frequency varies. Unsubscribe by replying STOP.
          Reply HELP for help or contact us at (978) 734-4474 or email us at{" "}
          <a href="mailto:hello@newstartmd.com" className="text-royal-600 underline">hello@newstartmd.com</a>. Phone
          numbers aren&apos;t shared with third parties.{" "}
          <Link href="/legal/privacy" className="text-royal-600 underline">Privacy Policy</Link> &amp;{" "}
          <Link href="/legal/terms" className="text-royal-600 underline">Terms</Link>.
        </label>
      </div>
      {state?.ok === false ? <p className="text-sm text-gold-700">{state.message}</p> : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center rounded-full bg-royal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-royal-700 disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
