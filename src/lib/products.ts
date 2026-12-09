// NEW START MD — PRODUCT CATALOG
// ---------------------------------------------------------------------------
// New Start carries the FULL line (per Todd's 2026-10-16 split: FitClinicMD is
// LegitScript-limited; New Start carries everything). This file is the catalog
// FRAMEWORK: real compounds grouped by the goal a visitor shops for, each with
// a neutral, usage-based one-liner. It is intentionally NOT the final clinical
// copy.
//
// TWO STANDING RULES (Michael, counsel) THIS FILE MUST OBEY:
//  1. USAGE LANGUAGE ONLY. Describe what people USE a compound for. No efficacy
//     or outcome claims. Everything here is paired with the sitewide notice
//     that these are not FDA-approved medicines and are prescribed only after a
//     provider visit.
//  2. NO FABRICATED DOSING OR PROVENANCE. Dosing, protocols and detailed copy
//     come from Todd's approved source document + clinical sign-off and are
//     populated into `detail` later — never invented here.
//
// The authoritative product list is the NewStartMD tab of Todd's product list
// dated 5 Nov 2026 (the 11.05.2026 pharmacy switch to Believe Rx + Vios); this
// catalog is kept in sync with it. Prices are unchanged from v16 except the new
// item (Recover $279); removed: TB-500 single, SS-31, Glow. Reta/cagrilintide are
// intentionally excluded (Michael: "we will not be providing them," 2026-10-27).
// New Start is fully standalone — no links to, or shared data with, FitClinicMD.

export type Goal = {
  slug: string;
  label: string;
  tagline: string;
};

export const GOALS: Goal[] = [
  { slug: "weight-loss", label: "Weight loss", tagline: "Metabolic and GLP-1 therapy." },
  { slug: "hormone", label: "Hormone & vitality", tagline: "TRT, sexual health, balance." },
  { slug: "recovery", label: "Recovery & performance", tagline: "Heal, repair, train harder." },
  { slug: "wellness", label: "Longevity & wellness", tagline: "Energy, anti-aging, resilience." },
  { slug: "mind", label: "Mind & mood", tagline: "Focus, calm, connection." },
];

export type Product = {
  slug: string;
  name: string;
  /** Other names people search for. */
  aka?: string[];
  goal: Goal["slug"];
  /** Usage-based one-liner. What people USE it for — never an outcome claim. */
  usedFor: string;
  /** Long-form copy, populated from the approved source + clinical sign-off. */
  detail?: string;
  /** Product photo (vial/packaging). Real photos only — supplied by the team;
   *  until set, a branded product-photo slot renders. */
  image?: string;
};

// Singles. The catalog shows ONLY what is on Todd's 11.05.2026 NewStartMD tab
// — "NewStartMD gets everything on the sheet." Compounds the sheet
// sells only inside a blend (CJC-1295, Ipamorelin, Semax, Selank, KPV, Oxytocin,
// Pinealon, PE-22-28) are NOT listed as standalone products; they live in their
// blends. Off-sheet compounds are not carried. The educational /peptides body
// map stays broad on purpose — it teaches, it does not sell. Descriptors are
// deliberately plain and usage-framed.
export const PRODUCTS: Product[] = [
  // Weight loss / metabolic
  { slug: "semaglutide", name: "Semaglutide", aka: ["GLP-1"], goal: "weight-loss", usedFor: "Appetite and weight management.", image: "/images/products/vial-semaglutide.jpg" },
  { slug: "tirzepatide", name: "Tirzepatide", aka: ["GLP-1/GIP"], goal: "weight-loss", usedFor: "Appetite and weight management.", image: "/images/products/vial-tirzepatide.jpg" },
  { slug: "mots-c", name: "MOTS-c", goal: "weight-loss", usedFor: "Metabolic and energy support." },

  // Hormone & vitality. The 11.05.2026 NewStartMD tab lists Enclomiphene Only as
  // its own line ($109/mo, Vios), so it is now a standalone product (Michael,
  // 2026-11-09); enclomiphene also remains inside the TRT Complete kit.
  { slug: "testosterone", name: "Testosterone", aka: ["TRT"], goal: "hormone", usedFor: "Hormone replacement for low testosterone." },
  { slug: "enclomiphene", name: "Enclomiphene", goal: "hormone", usedFor: "Oral support for the body's own testosterone production.", detail: "Enclomiphene (enclomiphene citrate) is the trans-isomer of clomiphene citrate and a selective estrogen receptor modulator (SERM). It works by blocking estrogen's negative-feedback signal at the hypothalamus and pituitary, which raises the body's output of luteinizing hormone (LH) and follicle-stimulating hormone (FSH); those hormones in turn signal the testes to produce more of the body's own testosterone. Because of this mechanism, it has been studied in men with secondary hypogonadism — low testosterone that originates in the brain's signaling rather than in the testes themselves — and it is often considered in situations where preserving fertility matters, since exogenous testosterone replacement suppresses the body's own LH and FSH and can reduce sperm production. Enclomiphene is not an FDA-approved finished drug product; in the United States it is dispensed through compounding pharmacies and is prescribed and supervised by a licensed provider on an individualized basis." },
  { slug: "pt-141", name: "PT-141", aka: ["Bremelanotide"], goal: "hormone", usedFor: "Libido and sexual-health support." },
  { slug: "kisspeptin", name: "Kisspeptin", goal: "hormone", usedFor: "Reproductive-hormone support." },
  // Connect — oxytocin / PT-141 / tadalafil dissolving tablet (Vios). NewStartMD
  // ONLY (off FitClinicMD). Listed as "Coming soon": price/pack still TBD from
  // Todd (Michael, 2026-12-07). No price is set in catalogPricing until Todd sends one.
  { slug: "connect", name: "Connect", aka: ["Oxytocin / PT-141 / Tadalafil"], goal: "hormone", usedFor: "Intimacy and sexual-health support (dissolving tablet)." },

  // Recovery & performance
  { slug: "bpc-157", name: "BPC-157", goal: "recovery", usedFor: "Soft-tissue and gut recovery support." },
  { slug: "ghk-cu", name: "GHK-Cu", goal: "recovery", usedFor: "Skin and tissue support (topical)." },
  { slug: "ll-37", name: "LL-37", goal: "recovery", usedFor: "Immune and antimicrobial support." },
  { slug: "thymosin-alpha-1", name: "Thymosin Alpha-1", goal: "recovery", usedFor: "Immune support." },
  { slug: "igf-1-lr3", name: "IGF-1 LR3", goal: "recovery", usedFor: "Muscle and tissue-growth support." },

  // Longevity & wellness
  { slug: "sermorelin", name: "Sermorelin", goal: "wellness", usedFor: "Growth-hormone and sleep support.", image: "/images/products/vial-sermorelin.jpg" },
  { slug: "tesamorelin", name: "Tesamorelin", goal: "wellness", usedFor: "Growth-hormone and body-composition support." },
  { slug: "nad", name: "NAD+", goal: "wellness", usedFor: "Cellular energy and longevity support.", image: "/images/products/vial-nad.jpg" },
  { slug: "glutathione", name: "Glutathione", goal: "wellness", usedFor: "Antioxidant and detox support." },
  { slug: "epitalon", name: "Epitalon", goal: "wellness", usedFor: "Longevity and sleep-cycle support." },
  { slug: "dsip", name: "DSIP", aka: ["Delta Sleep-Inducing Peptide"], goal: "wellness", usedFor: "Sleep-cycle support." },
];

export type Blend = {
  slug: string;
  name: string;
  goal: Goal["slug"];
  components: string[];
  usedFor: string;
  /** Product photo. Real photos only; a branded slot renders until set. */
  image?: string;
};

// Blends — the 11.05.2026 NewStartMD tab: nine blends. Glow is out; Recover
// (BPC-157 / KPV / TB-500, $279) is the new step up from Repair. Connect is not a
// blend — it is a men's-health dissolving tablet, carried as a "Coming soon"
// product (see PRODUCTS above), not listed here. CJC-1295 and Ipamorelin appear
// only here as blend components, never as standalone products.
export const BLENDS: Blend[] = [
  { slug: "repair", name: "Repair", goal: "recovery", components: ["BPC-157", "TB-500"], usedFor: "Combined soft-tissue recovery support." },
  { slug: "recover", name: "Recover", goal: "recovery", components: ["BPC-157", "KPV", "TB-500"], usedFor: "BPC-157 and TB-500, the peptides in Repair, plus KPV for added inflammation support. The next step up from Repair.", detail: "Recover builds on the Repair blend. It pairs BPC-157 and TB-500 — two of the most-studied soft-tissue recovery peptides, each working through a different pathway — with KPV, a short peptide fragment studied for its role in calming inflammation. People use it as a step up from Repair when they want added inflammation support alongside tissue recovery. Like the other peptide therapies here, it is compounded for you individually, is not an FDA-approved product, and is dispensed only after a licensed provider reviews your history and decides it is appropriate." },
  { slug: "klow", name: "Klow", goal: "recovery", components: ["BPC-157", "GHK-Cu", "KPV", "TB-500"], usedFor: "Full tissue-recovery and gut support." },
  { slug: "build", name: "Build", goal: "wellness", components: ["CJC-1295", "Ipamorelin"], usedFor: "Growth-hormone and recovery support." },
  { slug: "sculpt", name: "Sculpt", goal: "wellness", components: ["Tesamorelin", "Ipamorelin"], usedFor: "Growth-hormone and body-composition support." },
  { slug: "renew", name: "Renew", goal: "wellness", components: ["GHK-Cu", "Epithalon"], usedFor: "Skin and longevity support." },
  { slug: "rest", name: "Rest", goal: "wellness", components: ["DSIP", "BPC-157", "CJC-1295"], usedFor: "Sleep and recovery support." },
  { slug: "calm", name: "Calm", goal: "mind", components: ["Semax", "Selank"], usedFor: "Calm and anti-anxiety support." },
  { slug: "focus", name: "Focus", goal: "mind", components: ["Pinealon", "PE-22-28", "Selank"], usedFor: "Focus and cognitive support." },
];

export function productsByGoal(goal: string): Product[] {
  return PRODUCTS.filter((p) => p.goal === goal);
}
export function blendsByGoal(goal: string): Blend[] {
  return BLENDS.filter((b) => b.goal === goal);
}
export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}
export function getGoal(slug: string): Goal | undefined {
  return GOALS.find((g) => g.slug === slug);
}
