// NEW START MD — ASSESSMENT RECOMMENDATION RESOLVER
// ---------------------------------------------------------------------------
// The back half of the intake drill-down. The wizard (lib/assessment.ts +
// components/Assessment.tsx) collects a goal, lifestyle preferences and which
// parts of the "system" the visitor wants. This file turns those answers into:
//   1. a PROGRAM suggestion — real catalog items for the chosen goal, and
//   2. SERVICE matches — the kinds of partner/provider support they opted into
//      (nutrition, prepared meals, training, wearables, coaching).
//
// TWO HARD RULES (Michael + counsel), same as the catalog:
//   1. NON-PROMISSORY. Nothing here promises a result or says a therapy "will"
//      work. We surface where people commonly START; a licensed provider decides
//      what — if anything — is appropriate. All copy is suggestion-framed.
//   2. NO FABRICATION. Program items come straight from lib/products.ts (the
//      counsel-approved, usage-only catalog). Service matches are GENERIC on
//      purpose — "a vetted provider" — because real vendor matching lives in the
//      VCO backend and is not wired here yet (Michael: "generic for now, match
//      later"). Never invent a named provider, price, or protocol in this file.

import { GOAL_TO_SLUG } from "@/lib/assessment";
import { getGoal, productsByGoal, blendsByGoal } from "@/lib/products";

export type ProgramPick = {
  name: string;
  /** Usage-based one-liner, copied verbatim from the catalog. */
  usedFor: string;
  kind: "Therapy" | "Blend";
};

export type ServiceMatch = {
  /** What we'd pair them with, e.g. "Prepared-meal provider". */
  label: string;
  /** One generic, non-promissory line about the match. */
  detail: string;
};

export type Recommendation = {
  goalSlug: string;
  goalLabel: string;
  goalTagline: string;
  /** Suggestion-framed headline for the screen. */
  headline: string;
  /** Up to three real catalog items for the goal. May be empty if goal unknown. */
  picks: ProgramPick[];
  /** Support services matched from the parts they opted into. */
  services: ServiceMatch[];
};

type Answers = Record<string, string | string[]>;

function str(a: Answers, k: string): string {
  const v = a[k];
  return typeof v === "string" ? v : "";
}
function arr(a: Answers, k: string): string[] {
  const v = a[k];
  return Array.isArray(v) ? v : [];
}

/** Build the service matches from the opted-in functions and their follow-ups.
 *  Everything here is deliberately generic ("a vetted provider") — see rule 2. */
function serviceMatches(answers: Answers): ServiceMatch[] {
  const fns = arr(answers, "functions");
  const out: ServiceMatch[] = [];

  if (fns.includes("diet")) {
    const format = str(answers, "diet-format");
    const style = str(answers, "diet-style");
    const styleBit = style && style !== "No preference" ? ` (${style.toLowerCase()})` : "";
    if (format === "Prepared & delivered") {
      out.push({
        label: "Prepared-meal provider",
        detail: `Ready-to-eat meals${styleBit} from a vetted meal-prep provider, matched to your plan.`,
      });
    } else if (format === "Meal kits") {
      out.push({
        label: "Meal-kit provider",
        detail: `Pre-portioned meal kits${styleBit} from a vetted provider, so cooking is quick.`,
      });
    } else {
      out.push({
        label: "Nutrition plan",
        detail: `A nutrition plan${styleBit} shaped to how you like to eat.`,
      });
    }
  }

  if (fns.includes("training")) {
    const where = str(answers, "training-where");
    const days = str(answers, "training-days");
    const bits = [where ? where.toLowerCase() : "", days ? `${days} days/week` : ""].filter(Boolean);
    out.push({
      label: "Training program",
      detail: `Workouts matched to your goal${bits.length ? ` — ${bits.join(", ")}` : ""}.`,
    });
  }

  if (fns.includes("device")) {
    out.push({
      label: "Wearable sync",
      detail: "Your watch or ring connected so progress updates on its own.",
    });
  }

  if (fns.includes("coaching")) {
    const cadence = str(answers, "coaching-cadence");
    out.push({
      label: "1:1 coaching",
      detail: `A coach in your corner${cadence ? ` — ${cadence.toLowerCase()}` : ""}.`,
    });
  }

  return out;
}

/** Turn wizard answers into a suggestion. Pure — safe to call in a memo. */
export function recommendFromAnswers(answers: Answers): Recommendation {
  const goalChoice = str(answers, "goal");
  const goalSlug = GOAL_TO_SLUG[goalChoice] ?? "weight-loss";
  const goal = getGoal(goalSlug);

  // Up to three real catalog items for the goal: single therapies first, then
  // blends. mind has only blends; that's fine — this still yields real items.
  const items = [
    ...productsByGoal(goalSlug).map((p) => ({ name: p.name, usedFor: p.usedFor, kind: "Therapy" as const })),
    ...blendsByGoal(goalSlug).map((b) => ({ name: b.name, usedFor: b.usedFor, kind: "Blend" as const })),
  ];
  const picks = items.slice(0, 3);

  return {
    goalSlug,
    goalLabel: goal?.label ?? "Your goal",
    goalTagline: goal?.tagline ?? "",
    headline: `For ${(goal?.label ?? "your goal").toLowerCase()}, here's where many people start.`,
    picks,
    services: serviceMatches(answers),
  };
}

/** One-line summary of the recommendation for the lead note / backend handoff. */
export function recommendationSummary(rec: Recommendation): string {
  const parts: string[] = [`Suggested focus: ${rec.goalLabel}`];
  if (rec.picks.length) parts.push(`Starting points shown: ${rec.picks.map((p) => p.name).join(", ")}`);
  if (rec.services.length) parts.push(`Services matched: ${rec.services.map((s) => s.label).join(", ")}`);
  return parts.join(" · ");
}
