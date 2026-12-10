// Legal pages, in one place so routes, nav links and footer resolve.
// Privacy Policy, Terms of Service and the Telehealth Consent summary are
// finalized plain-language copy owned by Michael (counsel); Privacy/Terms also
// carry the mobile/SMS consent language required for A2P 10DLC carrier
// registration. The Telehealth Consent page is a plain-language summary; the
// BINDING consent is still presented and acknowledged in the patient app before
// a visit. Any doc still marked `draft: true` renders a visible "being
// finalized" note and is not indexed.

export type LegalDoc = {
  slug: string;
  title: string;
  updated: string;
  draft: boolean;
  intro: string;
  sections: { h: string; p: string }[];
};

export const LEGAL_DOCS: Record<string, LegalDoc> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    updated: "December 10, 2026",
    draft: false,
    intro:
      "This policy describes, in plain language, how New Start MD handles the information you share on this website and by phone or text. The full Notice of Privacy Practices for care delivered through the patient app is provided separately when you begin a visit.",
    sections: [
      { h: "What this site collects", p: "This marketing site collects the details you give us — your name, contact information including any phone number, and the goal you tell us — so we can respond. It does not run advertising pixels and does not collect health information here. To understand how the site is used and to improve its content and performance, we use a third-party optimization service (Gomega), which loads a script that collects standard site-usage and interaction data such as pages viewed and clicks; it is not used for advertising and does not receive any health information." },
      { h: "How we use it", p: "To respond to your request or partner application, to schedule and follow up on your care or inquiry, and nothing else. We do not sell your information." },
      // Text-message consent wording below is the carrier-reviewed language
      // confirmed by JustCall (Karan) on 2026-12-09 for A2P 10DLC approval —
      // do not paraphrase; carriers re-review the live page before approval.
      { h: "Text messages and your mobile number", p: "If you explicitly opt in to receive text messages from NewStartMD, we may send you messages regarding your inquiry, scheduling, appointment confirmations, reminders, and follow-ups. No mobile information will be shared with third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties, except service providers necessary to deliver the text messaging services. Message frequency varies. Message and data rates may apply. Reply STOP at any time to opt out or HELP for assistance. Consent to receive text messages is not a condition of purchase." },
      { h: "Your care information", p: "Any health information you provide during a visit is handled inside the patient app under its separate Notice of Privacy Practices, not here." },
      { h: "Contact us", p: "Questions about this policy or your information can be sent to hello@newstartmd.com." },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of Service",
    updated: "December 10, 2026",
    draft: false,
    intro:
      "These terms govern your use of the New Start MD website and your communications with us by phone and text.",
    sections: [
      { h: "Informational only", p: "Content on this site is educational and is not medical advice. Nothing here creates a provider-patient relationship; that begins only when you start a visit and a licensed provider accepts your care." },
      { h: "No guarantees", p: "Individual results vary, and a provider may determine that a therapy is not appropriate for you." },
      { h: "Eligibility", p: "You must be of legal age and located where New Start MD providers are licensed to be treated." },
      // Carrier-reviewed wording confirmed by JustCall (Karan) 2026-12-09 for
      // A2P 10DLC — verbatim; do not paraphrase.
      { h: "Text messages", p: "By explicitly opting in to receive text messages from NewStartMD (NEWSTARTMD LLC), you agree to receive SMS messages regarding your inquiries, scheduling, appointment confirmations, reminders, and follow-up communications. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe at any time or HELP for assistance. You may also contact us at hello@newstartmd.com or (978) 734-4474 for support. Consent to receive text messages is not a condition of purchase or receiving care. Opting out of text messages does not affect your ability to receive care through other channels. Carriers are not liable for delayed or undelivered messages. Please refer to our Privacy Policy for information on how we collect, use, and protect your personal information." },
    ],
  },
  sms: {
    slug: "sms",
    title: "Text Messaging Program",
    updated: "December 8, 2026",
    draft: false,
    intro:
      "This page describes New Start MD's text messaging (SMS) program — what messages we send, how you opt in, and how to stop them at any time. Messages are sent from (978) 734-4474.",
    sections: [
      { h: "The program", p: "New Start MD sends account- and care-related text messages — for example appointment confirmations, scheduling and reminders, and follow-up messages about your inquiry or your care. This is not a marketing or promotional texting program." },
      { h: "How you opt in", p: "You opt in by giving us your mobile number and agreeing to receive texts — when you provide it during a call with us, when you begin a visit or intake in the patient app, or by texting us first. We only message people who have given us their number and agreed; we never add a number on our own." },
      { h: "Message frequency", p: "Message frequency varies and depends on your interaction with us — for example confirming and reminding you about a scheduled visit, or following up on a request. There is no fixed number of messages." },
      { h: "Cost", p: "Message and data rates may apply, depending on your mobile plan and carrier. New Start MD does not charge you for the messages themselves." },
      { h: "How to opt out", p: "You can reply STOP to any message at any time to unsubscribe. After you reply STOP we send one confirmation and will not text you again unless you opt back in. Opting out of texts does not affect your ability to receive care through other channels." },
      { h: "Help", p: "Reply HELP to any message for help, or contact us at hello@newstartmd.com or (978) 734-4474." },
      { h: "Your mobile information", p: "Your mobile phone number and your text-messaging consent are never shared with or sold to any third parties or affiliates for their marketing or promotional purposes. See our Privacy Policy for how we handle your information." },
      { h: "Carriers", p: "Carriers are not liable for delayed or undelivered messages. Supported carriers may change without notice." },
    ],
  },
  "telehealth-consent": {
    slug: "telehealth-consent",
    title: "Telehealth Consent",
    updated: "December 9, 2026",
    draft: false,
    intro:
      "This summary explains what telehealth care through New Start MD involves. The binding consent is presented and acknowledged inside the patient app before any visit.",
    sections: [
      { h: "What telehealth means", p: "Your provider evaluates and treats you remotely, by secure messaging and/or video, rather than in person." },
      { h: "Its limits", p: "Telehealth is not for emergencies. If you have a medical emergency, call 911. A provider may decide an in-person visit is necessary and decline to prescribe." },
      { h: "Your consent", p: "Before any visit, you review and acknowledge the full telehealth consent in the patient app." },
    ],
  },
};
