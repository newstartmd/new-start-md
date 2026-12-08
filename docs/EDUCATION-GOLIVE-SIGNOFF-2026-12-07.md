# NewStartMD — Educational content go-live sign-off package
**Date:** 2026-12-07 · **Prepared for:** Michael Roth (counsel sign-off) · **Scope chosen:** publish the existing built content (40 deep reviews + 20 articles + body-map library) with a regulatory refresh — *not* the full 75-compound corpus port.

> ## ✅ COUNSEL SIGN-OFF — Michael Roth, 2026-12-07
> - **503A compounding-status language APPROVED.** The HHS interim enforcement-discretion wording (FR Doc. 2026-10-30; BPC-157, Epitalon, KPV, MOTS-c, Semax, TB-500) is approved as drawn from the Federal Register. Shipped in PRs #100 (NewStartMD) / #225 (FitClinicMD) and on open PR #33 (503MD).
> - **FDA GLP-1 NAION safety language** shipped in the same PRs.
> - **No medical-reviewer byline** — clinical responsibility sits with VirtualClinicOS (responsible party). PR #99.
> - **"Last reviewed" dates on the 40 deep reviews** — added (this PR).

---

## 1. What goes live (already built, in preview)

| Content type | Count | Source file | Shows "Last reviewed" date? | Graded? |
|---|---|---|---|---|
| **Deep reviews** (`/evidence/<slug>`) | **40** | `src/lib/fullReviews.ts` (3,561 lines, ~43k words) | ❌ **No** — gap | n/a (usage-language) |
| **Short evidence snapshots** (`/evidence`) | **20** | `src/lib/evidence.ts` | ✅ Yes (`Last reviewed {updated}`) | ✅ Yes |
| **Learn articles** (`/learn/<slug>`) | **20** | `src/lib/articles.ts` | ✅ Yes (`updated`, Aug–Oct 2026) + primary sources | n/a |
| **Peptide body-map** (`/peptides`) | ~30 | `src/lib/peptideSystems.ts` | n/a (browse index) | status chips |

**Provenance (important for Todd's question):** the 40 deep reviews are **generated from the approved FitClinicMD long-form documents** (the ~43k-word source PDFs). NewStartMD's deepest content *is* the FitClinicMD content, already carried over — so this content shares its origin with FitClinicMD by design. Counsel decisions are already baked in: usage-language not evidence-language (2026-08-31), evidence-tier labels stripped (2026-08-25), animal references kept only in "Who it is not for" with unconfirmed-in-people framing (2026-09-04).

---

## 2. Go-live gates — what's needed before publishing

### BLOCKERS (your decision / sign-off)
1. **Attorney sign-off.** The corpus methodology states *"Michael D. Roth to sign off before publishing."* This package is that decision point.
2. ~~**Named medical reviewer.**~~ **RESOLVED (Michael, 2026-12-07):** no medical-reviewer byline — New Start MD publishes education only and the clinical/medical responsibility sits with the prescribing provider via **VirtualClinicOS (the responsible party)**. Reviewer scaffolding removed in PR #99. "Last updated" dates stay (content currency, separate from a reviewer claim).
3. ~~**Regulatory refresh must land first.**~~ **DONE.** The exhaustive 74-compound re-verification completed (see `STUDY-REVERIFICATION-2026-12-07.md`). Two publish-critical deltas applied and approved: the **HHS 503A enforcement-discretion policy** (FR 2026-10-30) and the **FDA GLP-1 NAION class label change** (2026-11-09). ⚠️ **Correction to the draft of this line:** it previously said "WADA 2027 — peptides now S0 examples." That was a vendor-sourced overstatement; primary sourcing found **NO peptide status changes** in WADA 2027. Orforglipron's US approval predates the baseline (already reflected).

### FIXES (engineering, small)
4. ~~**Add a visible "Last updated / Last reviewed" date to the 40 deep reviews.**~~ **DONE (2026-12-07).** A hand-maintained `REVIEWS_LAST_REVIEWED` constant (`src/lib/reviewsMeta.ts`, "December 2026") renders a "Last reviewed …" line on every review page — both the graded "full picture" block and the review-only pages (blends + ungraded peptides, which had no date at all). Kept out of the generated `fullReviews.ts` so the generator can't wipe it; one set-level date rather than a per-review field because the corpus is generated and re-verified as one set.
5. **(If #2 = assign reviewer)** set `MEDICAL_REVIEW` and render the byline on review + article pages.

### CONFIRM (deployment)
6. **The site is NOT code-level noindexed.** `robots.ts` allows `/` for all crawlers **and** the citation bots (GPTBot, ClaudeBot, anthropic-ai, PerplexityBot, Google-Extended, OAI-SearchBot); only `/styleguide` is disallowed. "Preview" status = it's on the Vercel **preview URL / not the production domain**, not a code gate. So **go-live = promote to the production domain (DNS) + lift any Vercel deployment protection.** Confirm: (a) the production domain, (b) that you want AI crawlers allowed at launch (currently yes).

### ALREADY SATISFIED (no action)
- Medical disclaimer present and centralized (`legal.ts` `MEDICAL_DISCLAIMER`). ✅
- Usage-language discipline applied. ✅
- Citation crawlers explicitly allowed. ✅
- Per-page schema via `@/lib/schema`. ✅
- Articles carry `updated` dates + primary open-access sources. ✅

---

## 3. The 40 deep reviews (what publishes)

By category (from `fullReviews.ts`):
- **Metabolic & fat loss (5):** semaglutide, tirzepatide, mots-c, aod9604, + 1
- **Growth hormone & anabolic signaling (6):** sermorelin, cjc-1295, ipamorelin, tesamorelin, igf-1-lr3, build (blend)
- **Tissue repair & recovery (4):** bpc-157, tb-500, repair, klow
- **Inflammation & immune defense (4):** kpv, ll-37, thymosin-alpha-1, defend
- **Mitochondrial & cellular energy (5):** nad, ss-31, mots-c (cross), humanin-class, glow
- **Longevity, sleep & circadian (3):** epitalon, dsip, rest
- **Cognitive function & neuroprotection (6):** semax, selank, pinealon, pe-22-28, focus, calm
- **Sexual & reproductive health (3) + Sexual health & intimacy (1):** pt-141, kisspeptin, oxytocin, connect
- **Skin & anti-aging (2):** ghk-cu, renew
- **Hormone & vitality (1):** testosterone
- Plus blends sculpt, 5-amino-1mq, glutathione

> Note: `glow` and `ss-31` kept in education even though removed from the catalog (by design — education covers the field including what we don't sell).

---

## 4. Re-verification — COMPLETE
Exhaustive primary-sourced re-check of all 74 monographs done (8 agents). Full results: **`docs/STUDY-REVERIFICATION-2026-12-07.md`**. ~60 compounds NO CHANGE. **Two publish-critical deltas** must be applied before go-live:
1. **HHS 503A enforcement-discretion policy** (FR 2026-10-30) — BPC-157, Epitalon, KPV, MOTS-c, Semax, TB-500 → updates the "not lawfully compoundable" language on products we sell. **Attorney sign-off.**
2. **FDA GLP-1 NAION class label change** (2026-11-09) — add to semaglutide/tirzepatide safety sections.
