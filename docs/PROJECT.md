# Project log — Masseuse The Healer

> The agent reads this first on every session and updates it last. Humans can edit it too.
> Note: the site was built in Lovable before this log existed; earlier gates (G1–G7) were not recorded here.

## Status
- **Phase:** 7 Search & Business Profile
- **Next action:** Approve sitemap/log PR; request indexing of home page after new menu (PR #11); update Business Profile services, prices and photo to match the site; overdue 7-day Search Console check; client's Google account made Owner in Search Console.
- **Waiting on:** Operator
- **Open [[TBC]] items:** not audited yet

## Key facts
| Item | Value |
|---|---|
| Client contact (approver) | Boipelo (boipelolovedalia958@gmail.com) |
| Agency operator | Beast Growth Systems |
| Domain | masseusethehealer.com |
| Registrar / account owner | [[TBC]] |
| Domain expiry | [[TBC]] |
| Has email on domain? | [[TBC]] — site uses a Gmail address |
| Canonical URL | https://masseusethehealer.com/ (bare domain, matches Netlify primary domain) |
| GitHub repo | https://github.com/Beastgrowthsystems/MASSEUSETHEHEALER (Lovable-connected; don't rewrite history) |
| Netlify project / site ID | masseusethehealer / 690e379e-606f-41b8-a366-b61ecb4246f8 |
| Netlify team & plan | team 6a3be8ceb8a7e23619735345, Pro |
| DNS path | [[TBC]] — Namecheap or Netlify DNS |
| Official NAP (exact) | Name: Masseuse The Healer · Service areas: Kathu, Kuruman, Mothibistad (mobile) · Phone display: 078 650 1056 · Phone link: +27786501056 |
| Business's Google account (owner) | [[TBC]] — Search Console currently owned by agency account |
| Search Console | property type: Domain (DNS TXT) · verified: yes, 2026-11-17 · agency user: currently Owner → to become Full once client is Owner |
| Google Business Profile | exists, agency email is Manager (2026-11-17) · profile: https://share.google/PMDA4Ocp5WBi5TU4q · review link: https://g.page/r/CRBNmY9LPHmkECE/review · NAP confirmed matching by operator 2026-11-17 |

## Gates
| Gate | Status | Date | Approved by | What exactly was approved |
|---|---|---|---|---|
| G5 (change) Search Console prep | ✅ | 2026-11-17 | Operator | PR #3, merge commit 337b8b8, Netlify deploy 6afc42a2c53834eb017fdbd4 |
| G8a Search Console DNS record | ✅ | 2026-11-17 | Operator (did the step) | One TXT record at @ — google-site-verification; Domain property verified |
| G8 Search & Business Profile | ⏳ | | | Search Console part in progress; Business Profile not started |

## Approval log (verbatim)
- 2026-11-17 14:03 — G5 PR #3 — Operator — "Approve"
- 2026-11-17 14:13 — Change request PR #5 (favicon) — Operator — "approve"
- 2026-11-17 14:15 — PR #4 (project log) — Operator — "approve"
- 2026-11-17 14:36 — Title wording — Operator — "this heading is also the best : Mobile Massage in Kathu, Kuruman & Mothibistad | Masseuse The Healer"
- 2026-11-17 14:48 — PR #7 (Google profile + review links) — Operator — "approve"
- 2026-11-17 14:58 — PR #8 (mobile speed) after Deploy Preview — Operator — "approve"
- 2026-11-17 14:42 — PR #6 (SEO title/H1/schema/share image/alt text) after Deploy Preview — Operator — "everything matches / Approve"
- 2026-12-08 14:23 — PR #11 (new menu and prices) after Deploy Preview — Operator — merged on GitHub (no written approval recorded)

## Launch plan
| Milestone | Target date | Status |
|---|---|---|
| Search Console verified | 2026-11-17 | ✅ Domain property |
| Home page indexing requested | 2026-11-17 | ✅ |
| Sitemap submitted | 2026-11-17 | ✅ Status: Success |
| Search Console 7-day check (Pages + sitemap status) | 2026-11-24 | ⬜ |
| Search Console 4-week check (first query data) | 2026-12-15 | ⬜ |
| Home page re-indexing requested after new menu (PR #11) | 2026-12-08 | ⬜ |
| Business Profile services/prices/photo match site | 2026-12-08 | ⬜ |

## Decisions
- 2026-11-17 — Canonical is the bare domain (https://masseusethehealer.com/), not www — matches how the site is already served on Netlify.

## Change requests (after launch)
| Date | Request | Old → new | PR | Approved by | Live |
|---|---|---|---|---|---|
| 2026-12-08 | New menu and prices, keeping SEO | 3 treatments, no prices → Full Body with Hot Stones feature (R600) + 8 priced treatments (R150–R500) + Ancestral & Spiritual Consultations (R300); new hot stones photo; title → "Massage in Kuruman, Mothibistad & Kathu \| Masseuse The Healer"; description lists prices; schema adds priceRange R150 – R600 + ZAR; towns reordered Kuruman first | #11 (73d44e2), Netlify deploy 6b1812d91cdc8e72ce21dfbc | Operator | ✅ |
| 2026-11-17 | Mobile speed | PageSpeed mobile Perf 60 → 99, TBT 29,470 ms → 0 ms, Accessibility 96 → 100 (lighter smoke canvas, WebP photos, nav logo, heading order) | #8 (a861471) | Operator | ✅ |
| 2026-11-17 | Google profile + review links | footer links + schema sameAs | #7 (f8c4fc5) | Operator | ✅ |
| 2026-11-17 | SEO fixes from audit | Title + H1 with towns, HealthAndBeautyBusiness schema, og:image, per-photo alt text, Lovable meta removed | #6 (4e8670e) | Operator | ✅ |
| 2026-11-17 | Site had no own favicon | Lovable default heart → hands icon from client logo (ico 16/32/48, apple-touch 180, 512 png) | #5 (01f53b8) | Operator | ✅ |

## Open SEO items (from 2026-11-17 audit)
- Thin content: durations and prices added 2026-12-08 (PR #11). Still needs client input — about the therapist and training, FAQs (table, what to prepare).
- Rich Results Test on live URL — operator to run and report.
- Search Console ownership: client account to become Owner, agency → Full.

## Session notes
- 2026-11-17 — Added sitemap.xml, robots Sitemap line and canonical tag (PR #3, merged after approval). Operator verified Domain property via TXT, requested indexing of home page, submitted https://masseusethehealer.com/sitemap.xml. Sitemap confirmed live 14:07. Favicon replaced (PR #5). Next: resubmit sitemap, move Search Console ownership to client, then Google Business Profile.
- 2026-12-08 — New menu and prices live (PR #11, supplied as files with checksums; build passed). First Deploy Preview failed because Netlify fetched pull/11/head before GitHub created it; operator retried, preview ready 14:02. Operator merged 14:23; production deploy 6b1812d91cdc8e72ce21dfbc published 14:23:39. Note: page title changed from the wording approved 2026-11-17 ("Mobile Massage in Kathu, Kuruman & Mothibistad") to "Massage in Kuruman, Mothibistad & Kathu" as part of the supplied file. Sitemap lastmod bumped to 2026-12-08. Next: request indexing, update Business Profile, overdue 7-day check.
