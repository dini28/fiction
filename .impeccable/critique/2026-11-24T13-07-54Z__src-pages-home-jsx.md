---
target: homepage / overall UI (post-fix re-run)
total_score: 23
p0_count: 1
p1_count: 2
timestamp: 2026-11-24T13-07-54Z
slug: src-pages-home-jsx
---
Method: dual-agent (A: bcd60446-2f9b-4e31-9a3c-d5a209653745 · B: c38175e7-9719-4885-978c-74b9479a69a9)

#### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 2 | Loader Skip OK; Future Projects gated at autoAlpha:0 until ScrollTrigger |
| 2 | Match System / Real World | 3 | Fiction voice fixed; socials are generic platform roots |
| 3 | User Control and Freedom | 3 | Loader Skip + Esc Explorer; desktop champion pin hijacks scroll |
| 4 | Consistency and Standards | 2 | Tokens consistent; section treatments still feel stitched |
| 5 | Error Prevention | 3 | Email validation present; coming-soon empty names; fake subscribe |
| 6 | Recognition Rather Than Recall | 2 | Champions have no routes; platform icons often unlabeled |
| 7 | Flexibility and Efficiency | 2 | No skip for champion pin; one long marketing scroll |
| 8 | Aesthetic and Minimalist Design | 2 | Composition trimmed; eyebrow/grid/HUD clutter remains |
| 9 | Error Recovery | 3 | Newsletter error plain + actionable; reset works |
| 10 | Help and Documentation | 1 | No contextual help for Discord vs site / events |
| **Total** | | **23/40** | **Acceptable** |

#### Anti-Patterns Verdict

**LLM (A):** Still AI-assisted gaming-HUD costume, but failure mode shifted from dishonest lore to honest Fiction brand dressed as template cyber. Eyebrows, red grids, newsletter glass/scanlines remain. Riot theater, TextParallax, SystemConfiguration, metric stripe, gradient logo text cleared.

**Detector (B):** CLI 9→3 warnings — all remaining `layout-transition` (Newsletter + Header×2). Cleared: bounce×4, side-tab×1, gradient-text×1. Browser overlay injected successfully; many runtime hits are false positives (carousel off-viewport text, hidden checkout, FA bounce, intentional brand glow).

**Visual overlays:** Injected on http://localhost:5173/ (Assessment B tab).

#### Overall Impression
Floor rose hard on trust and CTA honesty (16→23). Score is now capped by HUD monoculture, IA overload, GSAP-gated Future Projects, and generic social destinations — not by missing brand tokens.

#### What's Working
1. Hero identity honest — FICTION/CHAMPIONS h1, Join the Squad → #community.
2. Trust cleanup shipped — Fiction Explorer, real community links pattern, newsletter validation, loader Skip, mobile header, roster names, event actions.
3. Brand register held — fonts + #ff4655; solid logo wordmark.

#### Priority Issues

**[P0] Future Projects can render invisible**
GSAP autoAlpha:0 until ScrollTrigger in NewsHomeSection — blank before trigger.
**Fix:** Visible by default; animate as enhancement only.
**Command:** `/impeccable harden`

**[P1] Homepage still asks for too many jobs**
News + Universe + champions + events + community + newsletter.
**Fix:** One primary post-hero job; demote the rest.
**Command:** `/impeccable distill`

**[P1] Socials are generic platform roots**
discord.com / twitch.tv / youtube.com — trust cliff after Join Discord.
**Fix:** Fiction-owned URLs or remove until real.
**Command:** `/impeccable clarify`

**[P2] AI HUD grammar still dominates**
Tracked eyebrows, red grids, newsletter glass/scanlines.
**Command:** `/impeccable quieter`

**[P2] Champions are spectacle without conversion**
No deep link from panels.
**Command:** `/impeccable shape CharacterShowcase CTA`

#### Persona Red Flags
**Jordan:** HUD without plain “what is Fiction?”; Discord → generic Discord home.
**Casey:** Header stays (good); long catalog after hero; Future cards risk blank; cart competes with CTA.
**Riley:** Subscribe succeeds with no persistence; empty coming-soon names; GSAP blank-state bug.

#### Minor Observations
Hero YouTube chrome leak; operative-success-card naming leftover; maintenance event has no action; cart checkout in DOM on marketing home; uniform fade-up tell.

#### Questions to Consider
1. If the only job were “Join Discord this week,” what 60% of the scroll would you delete?
2. Studio brand or live-ops portal — can the homepage be only one?
3. What remains if you ban red grids and tracked eyebrows for one pass?
