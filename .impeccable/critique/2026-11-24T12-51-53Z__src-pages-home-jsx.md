---
target: homepage / overall UI
total_score: 16
p0_count: 1
p1_count: 2
timestamp: 2026-11-24T12-51-53Z
slug: src-pages-home-jsx
---
Method: dual-agent (A: 63dc5d97-f8d3-4ed7-ab67-f48a0a6c2182 · B: b93d8d86-ea1f-401c-8cde-6e992cddd6ca)

#### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Loader + LIVE exist; dead CTAs and non-link socials give no feedback |
| 2 | Match System / Real World | 2 | Gaming voice undermined by Riot leftovers and placeholder roster names |
| 3 | User Control and Freedom | 2 | Esc closes Explorer; forced loader; dead #join; auto-hiding header |
| 4 | Consistency and Standards | 2 | SysConfig≈EventSchedule clones; Newsletter cyan breaks tokens; Explorer ≠ Fiction IA |
| 5 | Error Prevention | 2 | Native email required only; fake success path; # / placeholder destinations |
| 6 | Recognition Rather Than Recall | 2 | Destinations opaque (Join → where? Specs → which title?) |
| 7 | Flexibility and Efficiency | 1 | No skip-loader; long scroll tax; custom cursor; no accelerators |
| 8 | Aesthetic and Minimalist Design | 1 | 8 shouting sections, HUD chrome, metric cards, decorative noise |
| 9 | Error Recovery | 1 | Newsletter is success theater; no real failure/recovery UX |
| 10 | Help and Documentation | 1 | No help, FAQ, or glossary for dense jargon |
| **Total** | | **16/40** | **Poor** |

#### Anti-Patterns Verdict

**LLM assessment (A):** PARTIAL slop. Committed brand stack (Turret Road / Bruno Ace SC / Atomic Age + #ff4655 + noise) is a real POV. Tells: repeated SectionStart eyebrow grammar, SysConfig≈EventSchedule twin CSS, community left red stripe, logo gradient text, hero-metric community cards, cyberpunk Newsletter HUD theater, Riot IP + via.placeholder.com in Explorer, placeholder character names (George/Liam…).

**Deterministic scan (B):** CLI exit 2 — 9 warnings: bounce-easing×4 (Newsletter, Header), layout-transition×3 (Newsletter, Header), side-tab×1 (Community.css border-left), gradient-text×1 (Header logo). Browser live detect ~30 overlays: glow×7, low-contrast×4, heading-skip×3, wide tracking×3, AI palette×3, plus bounce/layout/all-caps/tiny-text. Agree with A on stripe, gradient text, bounce, glow density. False positives: checkout-modal DOM noise, intentional brand glow, FA bounce library, cyan as possible intentional cyber signal.

**Visual overlays:** Successfully injected on http://localhost:5173/ — yellow Impeccable banner + labeled markers were visible in the browser tab used for Assessment B.

#### Overall Impression
Hero craft and brand type/color are strong; the page then dumps eight equal-volume sections (~12k px) with broken primary actions and non-Fiction Explorer content. Biggest opportunity: make the first action real and give the scroll a product spine instead of a theme-park of every feature.

#### What's Working
1. Brand type + red + noise + loader ritual feel like a studio, not SaaS cream.
2. Hero scramble/GSAP/full-bleed video is a real emotional peak.
3. CharacterShowcase pin + Newsletter HUD are ambitious (overbuilt but intentional).

#### Priority Issues

**[P0] Dead primary CTA + fake Explorer destinations**
- **What:** Hero Join → `#join` (missing). Explorer → Riot/#/placeholders. Community `url: "#"`.
- **Why it matters:** First action fails; trust dies before News.
- **Fix:** Wire CTA to a real route (`/armory`, Discord, `/news`, or `#community` with id). Purge Riot/placeholder Explorer; Fiction IP only.
- **Suggested command:** `/impeccable clarify` then `/impeccable harden`

**[P1] IA dump — eight equal-volume sections, no product spine**
- **What:** News, games, immersion bumper, unlabeled specs, roster, events, community, newsletter all shout equally.
- **Why it matters:** First-timers cannot answer what Fiction is or what to do next. Cognitive load 7/8 failed.
- **Fix:** Cut/demote 2–3 blocks; bind Specs+Characters to one named title; one primary conversion per fold.
- **Suggested command:** `/impeccable distill` then `/impeccable layout`

**[P1] Mobile scroll tax + chrome hostility**
- **What:** ~12k page; character stack ~2587px; auto-hiding header; forced ~4s loader; nav collapses early.
- **Why it matters:** Thumb users abandon mid-roster.
- **Fix:** Mobile carousel/featured roster; shorten/skip loader; sticky reachability for primary CTA.
- **Suggested command:** `/impeccable adapt`

**[P2] Section-template sameness + ban-list chrome**
- **What:** Twin Sys/Event CSS; eyebrows everywhere; left-stripe; logo gradient text; metric cards. Detector confirms side-tab, gradient-text, bounce, glow.
- **Why it matters:** Reads generated; dilutes distinctive fonts.
- **Fix:** Differentiate Event vs Specs; kill stripe; solid logo color; one proof instead of metric cluster.
- **Suggested command:** `/impeccable quieter` / `/impeccable typeset`

**[P3] IP / a11y compounding “fake studio”**
- **What:** Hero titles aria-hidden; placeholder roster names; almost no prefers-reduced-motion outside News.
- **Why it matters:** Missed H1, motion tax, lore trust break.
- **Fix:** Accessible heading; rename roster; global reduced-motion.
- **Suggested command:** `/impeccable audit` / `/impeccable polish`

#### Persona Red Flags

**Jordan (First-Timer):** Dead Join CTA; Explorer shows Riot world; System Protocols with no game name; characters named George/Liam; Newsletter “enlist frequency index” obscures email signup.

**Casey (Mobile):** Hamburger-only + hiding header; character vertical marathon; CTAs not thumb-sticky; heavy video+GSAP on long page.

**Riley (Stress Tester):** Clickable-looking `#` / non-anchors; newsletter always “succeeds”; placeholder art; Event “Register” with no control; empty cart chrome on marketing home.

#### Minor Observations
- TextParallax is mood-only with no CTA.
- Footer socials are icons without hrefs.
- Sign In buried while cart stays visible.
- Hero YouTube embed can leak third-party chrome.
- No PRODUCT.md — `/impeccable init` would help later.

#### Questions to Consider
1. If Fiction is a studio, why does the first screen sell a nameless esports tournament instead of Fiction’s mark or one owned universe?
2. Would cutting System Protocols + TextParallax make Character → Event → Community feel like a launch arc?
3. What if “Join the Battle” only ever meant one destination — and Explorer refused anything that isn’t shippable Fiction IP?
