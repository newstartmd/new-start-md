// PEPTIDE CATEGORY MAP — the "explained plainly" education library.
//
// The same compounds as the body-system map (see peptideSystems.ts), grouped
// instead by the clinical/pharmacological family people actually read about:
// eight categories, each compound once, marked by where it stands with the FDA.
// This is the organization Todd confirmed for the network peptide education
// (the FitClinicMD first-draft "Peptides, explained plainly" library).
//
// Education only: `use` says what people and studies use a compound for, never
// that it works or is appropriate for anyone — a licensed provider decides that.
// Pure hormone therapy (testosterone, HCG, enclomiphene) is not a peptide and
// lives in Protocols (/products), not in this single-peptides grid.

import type { PeptideStatus } from "./peptideSystems";
export { STATUS_LABEL } from "./peptideSystems";

export type CategoryPeptide = {
  name: string;
  aka?: string;
  use: string;
  status: PeptideStatus;
  /** Evidence detail slug (/evidence/<slug>) when a graded profile exists, so
   *  the card drills down to the full, sourced information. */
  evidence?: string;
};

export type PeptideCategory = {
  label: string;
  blurb: string;
  items: CategoryPeptide[];
};

export type CategoryKey =
  | "metabolic"
  | "growth"
  | "mitochondrial"
  | "repair"
  | "immune"
  | "cognitive"
  | "longevity"
  | "sexual";

/** Render order of the category sections. */
export const CATEGORY_ORDER: CategoryKey[] = [
  "metabolic",
  "growth",
  "mitochondrial",
  "repair",
  "immune",
  "cognitive",
  "longevity",
  "sexual",
];

export const CATEGORIES: Record<CategoryKey, PeptideCategory> = {
  metabolic: {
    label: "Metabolic & fat loss",
    blurb: "Gut-hormone and metabolic signals studied for appetite and weight.",
    items: [
      { name: "5-Amino-1MQ", use: "Metabolic support; early research.", status: "research" },
      { name: "AOD-9604", aka: "hGH fragment", use: "Promoted for fat metabolism; limited human evidence.", status: "research" },
      { name: "Semaglutide", aka: "GLP-1", use: "Appetite and weight management; the molecule in Wegovy and Ozempic.", status: "ok", evidence: "semaglutide" },
      { name: "Tirzepatide", aka: "GLP-1 / GIP", use: "Appetite and weight management; the molecule in Zepbound and Mounjaro.", status: "ok", evidence: "tirzepatide" },
    ],
  },
  growth: {
    label: "Growth hormone & anabolic signaling",
    blurb: "Compounds studied for the body's own growth-hormone rhythm and recovery.",
    items: [
      { name: "CJC-1295", aka: "GHRH analog", use: "Growth-hormone pulses, often paired with ipamorelin.", status: "compound", evidence: "cjc-1295" },
      { name: "IGF-1 LR3", use: "Studied for its role in muscle and tissue growth.", status: "research", evidence: "igf-1-lr3" },
      { name: "Ipamorelin", aka: "GH secretagogue", use: "A selective growth-hormone signal; carried in growth blends.", status: "compound" },
      { name: "Sermorelin", aka: "GHRH", use: "Growth-hormone support, typically a nightly injection.", status: "compound", evidence: "sermorelin" },
      { name: "Tesamorelin", aka: "GHRH analog", use: "Visceral fat; the molecule in Egrifta.", status: "ok", evidence: "tesamorelin" },
    ],
  },
  mitochondrial: {
    label: "Mitochondrial & cellular energy",
    blurb: "Compounds studied for cellular energy and everyday vitality.",
    items: [
      { name: "Glutathione", aka: "antioxidant", use: "Antioxidant support, used for skin and detox pathways.", status: "compound", evidence: "glutathione" },
      { name: "MOTS-c", aka: "mitochondrial", use: "Metabolic and energy support; early research.", status: "research", evidence: "mots-c" },
      { name: "NAD+", use: "Cellular energy and metabolism support.", status: "compound", evidence: "nad" },
      { name: "SS-31", aka: "Elamipretide", use: "Mitochondrial function; studied in clinical trials.", status: "trial", evidence: "ss-31" },
    ],
  },
  repair: {
    label: "Tissue repair & recovery",
    blurb: "Compounds studied for soft-tissue, gut-lining, and joint recovery.",
    items: [
      { name: "BPC-157", use: "Studied for injury and gut-lining recovery; not tested in people.", status: "research", evidence: "bpc-157" },
      { name: "GHK-Cu", aka: "copper peptide", use: "Skin and tissue repair; often topical.", status: "compound", evidence: "ghk-cu" },
      { name: "TB-500", aka: "TB4 fragment", use: "Soft-tissue recovery; early research.", status: "research", evidence: "tb-500" },
    ],
  },
  immune: {
    label: "Inflammation & immune defense",
    blurb: "Thymic and antimicrobial peptides studied for immune support.",
    items: [
      { name: "KPV", use: "Gut-lining and inflammatory support; early research.", status: "research" },
      { name: "LL-37", aka: "cathelicidin", use: "Antimicrobial peptide; early research.", status: "research", evidence: "ll-37" },
      { name: "Thymosin alpha-1", aka: "Tα1", use: "Immune modulation; studied in infection and immunity.", status: "research", evidence: "thymosin-alpha-1" },
    ],
  },
  cognitive: {
    label: "Cognitive function & neuroprotection",
    blurb: "Peptides studied for focus, calm, and mental clarity. Mostly early-stage.",
    items: [
      { name: "Dihexa", use: "Memory and neural signaling; early research.", status: "research" },
      { name: "Selank", use: "Calm and anxiety; early research.", status: "research" },
      { name: "Semax", use: "Focus and cognition; studied mainly outside the US.", status: "research" },
    ],
  },
  longevity: {
    label: "Longevity, sleep & circadian",
    blurb: "Compounds studied for healthy aging and deeper, more regular sleep.",
    items: [
      { name: "DSIP", aka: "delta-sleep", use: "Sleep signaling; limited human evidence.", status: "research", evidence: "dsip" },
      { name: "Epitalon", use: "Studied for aging and sleep-wake rhythm; early research.", status: "research", evidence: "epitalon" },
    ],
  },
  sexual: {
    label: "Sexual & reproductive health",
    blurb: "Signals studied for desire, reproductive health, and connection.",
    items: [
      { name: "Kisspeptin-10", use: "Reproductive-hormone signaling; early research.", status: "research", evidence: "kisspeptin" },
      { name: "Oxytocin", use: "Bonding and arousal signaling; compounded.", status: "compound" },
      { name: "PT-141", aka: "Bremelanotide", use: "Sexual desire; the molecule in FDA-approved Vyleesi.", status: "ok", evidence: "pt-141" },
    ],
  },
};

/** Total number of single peptides across all categories (derived, never hard-coded). */
export const SINGLE_PEPTIDE_COUNT = CATEGORY_ORDER.reduce(
  (sum, key) => sum + CATEGORIES[key].items.length,
  0,
);
