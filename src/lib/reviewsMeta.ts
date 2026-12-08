// Last-reviewed date for the ported long-form reviews rendered from
// `fullReviews.ts`.
//
// WHY IT LIVES HERE, NOT IN fullReviews.ts. That file is GENERATED from the
// approved FitClinicMD source documents and carries a header forbidding
// hand-edits, so a date added there would be wiped on the next generator run.
// This constant is hand-maintained and safe from that.
//
// WHY ONE DATE, NOT ONE PER REVIEW. The ~43k-word review corpus is generated as
// a single set from the approved source documents and verified against current
// regulation together (most recently the 2026-12-07 regulatory re-verification:
// HHS 503A enforcement-discretion policy and the FDA GLP-1 NAION label change).
// A single set-level date is therefore accurate for every review; distinct
// per-review timestamps would imply independent review cycles we do not run.
//
// Bump this whenever the review corpus is regenerated or re-verified.
export const REVIEWS_LAST_REVIEWED = "December 2026";
