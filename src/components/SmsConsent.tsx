import Link from "next/link";
import { brand } from "@/config/brand";

// A2P 10DLC web-form opt-in. Per the carriers' / JustCall opt-in spec the
// checkbox must be user-selectable, NOT pre-checked, and NOT required, the
// phone field must be optional, and the disclosure must carry: who sends,
// what is sent, "consent is not a condition of purchase", msg & data rates,
// frequency varies, STOP/HELP, a contact number + email, a no-third-party
// statement, and hyperlinks to the Privacy Policy and Terms. Render this
// anywhere a mobile number is collected.
export function SmsConsent() {
  return (
    <label
      htmlFor="smsConsent"
      className="flex items-start gap-3 rounded-lg border border-line-200 bg-white p-4"
    >
      <input
        id="smsConsent"
        name="smsConsent"
        type="checkbox"
        value="yes"
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-line-200 text-royal-600 focus:ring-royal-600 focus:ring-offset-0"
      />
      <span className="text-xs leading-relaxed text-slate-500">
        By checking this box, you consent to receive text messages (appointment
        confirmations, reminders, and follow-up messages) from {brand.name} at the
        number provided. Consent is not a condition of purchase. Message &amp; data
        rates may apply. Message frequency varies. Reply STOP to unsubscribe or HELP
        for help, or contact us at {brand.phone} or{" "}
        <a href={`mailto:${brand.supportEmail}`} className="text-royal-600 underline">
          {brand.supportEmail}
        </a>
        . Phone numbers aren&apos;t shared with third parties. See our{" "}
        <Link href="/legal/privacy" className="text-royal-600 underline">
          Privacy Policy
        </Link>{" "}
        &amp;{" "}
        <Link href="/legal/terms" className="text-royal-600 underline">
          Terms
        </Link>
        .
      </span>
    </label>
  );
}
