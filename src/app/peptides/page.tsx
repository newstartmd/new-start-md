import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section, Eyebrow, Button, Disclaimer } from "@/components/ui";
import SystemMap from "@/components/SystemMap";
import { SITE } from "@/lib/site";
import { MEDICAL_DISCLAIMER } from "@/lib/legal";
import {
  CATEGORIES,
  CATEGORY_ORDER,
  SINGLE_PEPTIDE_COUNT,
  STATUS_LABEL,
  type CategoryPeptide,
} from "@/lib/peptideCategories";
import { STATUS_CHIP, STATUS_ORDER } from "@/lib/peptideSystems";
import { BLENDS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Peptides, explained plainly — the education library",
  description:
    "The peptides people ask about, grouped by what they act on, each marked by where it stands with the FDA. Start with how peptides work, go deeper on the foundations, then browse single peptides and blends. Education only.",
  alternates: { canonical: `${SITE.url}/peptides` },
  openGraph: {
    title: "Peptides, explained plainly — the education library",
    description:
      "Single peptides grouped into eight plain categories, each marked by where it stands with the FDA. Start here, then go deeper.",
    url: `${SITE.url}/peptides`,
  },
};

// Blends are carried by purpose. Labels map the commerce "goal" to the
// plain-English grouping the education library reads in.
const BLEND_GROUPS: { goal: string; label: string }[] = [
  { goal: "recovery", label: "Recovery & repair" },
  { goal: "wellness", label: "Growth, longevity & sleep" },
  { goal: "mind", label: "Focus & calm" },
];

function StatusChip({ status }: { status: CategoryPeptide["status"] }) {
  const c = STATUS_CHIP[status];
  return (
    <span
      className="inline-flex items-center rounded-full px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide"
      style={{ backgroundColor: c.bg, color: c.fg }}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

function PeptideCard({ p }: { p: CategoryPeptide }) {
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold text-navy-950">{p.name}</h3>
          {p.aka ? (
            <p className="mt-0.5 text-xs uppercase tracking-wide text-slate-400">{p.aka}</p>
          ) : null}
        </div>
        <StatusChip status={p.status} />
      </div>
      <p className="mt-3 text-sm text-slate-500">{p.use}</p>
      {p.evidence ? (
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-royal-600 transition group-hover:gap-2">
          Read the evidence <span aria-hidden>→</span>
        </span>
      ) : null}
    </>
  );

  if (p.evidence) {
    return (
      <Link
        href={`/evidence/${p.evidence}`}
        className="group flex flex-col rounded-xl2 border border-line-200 bg-white p-5 shadow-xs transition hover:border-royal-600 hover:shadow-card"
      >
        {inner}
      </Link>
    );
  }

  return (
    <div className="flex flex-col rounded-xl2 border border-line-200 bg-white p-5 shadow-xs">
      {inner}
    </div>
  );
}

export default function PeptidesPage() {
  const blendCount = BLENDS.length;

  return (
    <>
      {/* Hero */}
      <div className="glow border-b border-line-200">
        <Container className="py-16 sm:py-20">
          <div className="max-w-2xl animate-rise">
            <Eyebrow>Education library</Eyebrow>
            <h1 className="mt-4 text-4xl font-medium leading-[1.05] sm:text-5xl">
              Peptides,
              <br />
              <span className="italic text-royal-600">explained plainly.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-500">
              The compounds people ask us about — what each one is, what people use it
              for, and where it really stands with the FDA. Start with how peptides work,
              go deeper on the foundations, then browse the full library by what each
              compound acts on.
            </p>
            <p className="mt-4 max-w-xl text-sm text-slate-500">
              This library is education — it covers the whole field, including compounds we
              don&apos;t sell. What a licensed provider can actually prescribe for you lives in{" "}
              <Link href="/products" className="font-semibold text-royal-600 hover:text-royal-700">
                Protocols
              </Link>
              .
            </p>
          </div>
        </Container>
      </div>

      {/* Three doors + browse cards */}
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {/* Start here */}
          <Link
            href="/learn/how-peptides-actually-work"
            className="group rounded-xl2 border border-royal-200 bg-white p-6 shadow-card transition hover:border-royal-400"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-royal-600">
              Start here
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-navy-950">
              How peptides actually work
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Why the same peptide works for one person and not another — and how to get
              from a goal to the right group of compounds.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-royal-600">
              Read it <span aria-hidden>→</span>{" "}
              <span className="font-normal text-slate-400">· 10 min</span>
            </span>
          </Link>

          {/* Go deeper */}
          <Link
            href="/learn#foundations"
            className="group rounded-xl2 border border-line-200 bg-mist-50 p-6 shadow-card transition hover:border-royal-300"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Go deeper
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-navy-950">
              Peptide foundational knowledge
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Ten short pieces, read in order: how this field is regulated, who makes your
              medication, and what treatment actually involves.
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-royal-600">
              Read the foundations <span aria-hidden>→</span>{" "}
              <span className="font-normal text-slate-400">· ~20 min</span>
            </span>
          </Link>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <a
            href="#single-peptides"
            className="rounded-xl2 border border-line-200 bg-white p-6 transition hover:border-royal-300"
          >
            <h2 className="text-xl font-semibold text-navy-950">Single peptides</h2>
            <p className="mt-1 text-sm text-slate-500">
              {SINGLE_PEPTIDE_COUNT} compounds, grouped into eight plain categories.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-royal-600">
              Browse <span aria-hidden>→</span>
            </span>
          </a>
          <a
            href="#blends"
            className="rounded-xl2 border border-line-200 bg-white p-6 transition hover:border-royal-300"
          >
            <h2 className="text-xl font-semibold text-navy-950">Peptide blends</h2>
            <p className="mt-1 text-sm text-slate-500">
              {blendCount} combinations, grouped by purpose.
            </p>
            <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-royal-600">
              Browse <span aria-hidden>→</span>
            </span>
          </a>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <Link
            href="/learn/how-the-fda-sees-peptide-medicines"
            className="flex items-center justify-between rounded-xl2 border border-line-200 bg-white px-5 py-4 text-sm transition hover:border-royal-300"
          >
            <span>
              <span className="font-semibold text-navy-950">Peptides and the FDA</span>{" "}
              <span className="text-slate-400">— where things actually stand</span>
            </span>
            <span aria-hidden className="text-royal-600">→</span>
          </Link>
          <Link
            href="/learn/how-glp-1-medicines-work"
            className="flex items-center justify-between rounded-xl2 border border-line-200 bg-white px-5 py-4 text-sm transition hover:border-royal-300"
          >
            <span>
              <span className="font-semibold text-navy-950">GLP-1 medicines</span>{" "}
              <span className="text-slate-400">— approved vs compounded</span>
            </span>
            <span aria-hidden className="text-royal-600">→</span>
          </Link>
        </div>
      </Section>

      {/* Single peptides, by category */}
      <Section id="single-peptides" className="border-t border-line-200 bg-mist-50">
        <div className="max-w-2xl">
          <Eyebrow>Single peptides</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl">One short profile per compound.</h2>
          <p className="mt-4 text-slate-500">
            What it is, what people use it for, and where it stands with the FDA. Grouped by
            what the compound acts on, so you can read the family you came for.
          </p>
        </div>

        {/* Status legend */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {STATUS_ORDER.map((s) => (
            <span key={s} className="inline-flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: STATUS_CHIP[s].fg }}
              />
              <span className="text-xs text-slate-500">{STATUS_LABEL[s]}</span>
            </span>
          ))}
        </div>

        <div className="mt-10 space-y-12">
          {CATEGORY_ORDER.map((key) => {
            const cat = CATEGORIES[key];
            return (
              <div key={key}>
                <h3 className="text-xl font-semibold text-royal-700">{cat.label}</h3>
                <p className="mt-1 max-w-2xl text-sm text-slate-500">{cat.blurb}</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {cat.items.map((p) => (
                    <PeptideCard key={p.name} p={p} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Blends, grouped by purpose */}
      <Section id="blends" className="border-t border-line-200">
        <div className="max-w-2xl">
          <Eyebrow>Peptide blends</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl">Combinations, grouped by purpose.</h2>
          <p className="mt-4 text-slate-500">
            Some peptides are carried only inside a blend. What a provider can prescribe for
            you lives in{" "}
            <Link href="/products" className="font-semibold text-royal-600 hover:text-royal-700">
              Protocols
            </Link>
            .
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {BLEND_GROUPS.map((grp) => {
            const blends = BLENDS.filter((b) => b.goal === grp.goal);
            if (blends.length === 0) return null;
            return (
              <div key={grp.goal}>
                <h3 className="text-xl font-semibold text-royal-700">{grp.label}</h3>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {blends.map((b) => (
                    <div
                      key={b.slug}
                      className="rounded-xl2 border border-line-200 bg-white p-5 shadow-xs"
                    >
                      <h4 className="text-lg font-semibold text-navy-950">{b.name}</h4>
                      <p className="mt-0.5 text-xs uppercase tracking-wide text-slate-400">
                        {b.components.join(" · ")}
                      </p>
                      <p className="mt-3 text-sm text-slate-500">{b.usedFor}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <Button href="/products">Browse treatments</Button>
        </div>
      </Section>

      {/* Or explore by where it acts in the body (the body-system map) */}
      <Section className="border-t border-line-200 bg-mist-50">
        <div className="max-w-2xl">
          <Eyebrow>Another way in</Eyebrow>
          <h2 className="mt-4 text-3xl sm:text-4xl">Or explore by where it acts in the body.</h2>
          <p className="mt-4 text-slate-500">
            Same compounds, mapped to the body system they act in. Pick the part of the body
            you care about and see what&apos;s studied there.
          </p>
        </div>
        <div className="mt-10">
          <SystemMap />
        </div>
      </Section>

      {/* Why ours reads differently */}
      <Section className="border-t border-line-200">
        <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,360px)] lg:items-center">
          <div className="max-w-xl">
            <Eyebrow>Why ours reads differently</Eyebrow>
            <h2 className="mt-4 text-3xl sm:text-4xl">We show the evidence, not just the hype.</h2>
            <p className="mt-4 text-slate-500">
              Every profile tells you plainly whether a compound is FDA-approved, made
              by a licensed compounding pharmacy, still in clinical trials, or only in
              early research. When something has never been tested in people, we say so
              instead of softening it. That honesty is the point: the compounds here
              are prescribed only when a licensed provider decides they fit you.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button href="/products">Browse treatments</Button>
              <Button href="/how-it-works" variant="ghost">
                How care works
              </Button>
            </div>
          </div>

          {/* How it's made callout */}
          <div className="rounded-xl2 border border-line-200 bg-white p-6 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              Where your medicine comes from
            </p>
            <h3 className="mt-2 text-2xl text-navy-950">Licensed U.S. pharmacies.</h3>
            <p className="mt-3 text-sm text-slate-500">
              Nothing here is bought off a shelf or an unverified website. Every therapy is
              compounded by a licensed U.S. pharmacy from a prescription in your name, under
              published sterile-compounding standards.
            </p>
            <Link
              href="/how-it-works"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-royal-600 hover:text-royal-700"
            >
              How care works <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <div className="mt-12 max-w-3xl border-t border-line-200 pt-6">
          <Disclaimer>{MEDICAL_DISCLAIMER}</Disclaimer>
        </div>
      </Section>
    </>
  );
}
