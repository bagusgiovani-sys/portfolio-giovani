# progress.md — Development Log

## Session: 2026-12-04 — Intro and deployment report

- User identified the removed motion toggle as a possible cause of the stopped animation. Removing that control had also changed the portfolio motion context from its previous default-on behavior to the device reduced-motion setting. Restored the context's prior default-on behavior without restoring the toggle. Some components and CSS still respect the device's reduced-motion preference independently; user-side verification remains needed.
- User reports site motion still appears stopped and requests a responsive hero chat redesign: black “Let's talk” bubble on desktop; on mobile a button left of the portrait, three cards in a right-side column, and a pixel transition that replaces the hero copy with chat and shows a close-up of the same portrait. On desktop the bubble expands and the portrait becomes a close-up. Implemented locally; production build and TypeScript pass, and changed-component lint reports one existing image warning. The user will review the visual result. Motion investigation remains open: the code intentionally disables motion if the device requests reduced motion, and we asked whether that setting is enabled on the affected device; do not assume the answer or claim the report is fixed.
- User clarified that the existing hero speech bubble itself should expand and change state for chat rather than opening a separate panel. Reworked the bubble to expand in place, display messages, accept input, and show an animated waiting state; respects reduced motion.
- User reported the deployed chat says it is not configured and that the intro flashes while site animations do not move. The chat message is returned when `GEMINI_API_KEY` is absent from the server environment; the key configured locally is not automatically available in Vercel. Asked whether the Production environment variable was added and the site redeployed. Do not expose the key.
- Found that `PortfolioTheme` follows the device's reduced-motion preference and previously dismissed the reduced-motion intro after only 100 ms, which can cause the reported flash. Increased that duration to 1.5 seconds while keeping reduced-motion support. Whether reduced motion is enabled on the user's device, and whether that explains the missing animations, remains unconfirmed; asked which device and setting they are using. Do not claim this fixes missing animation for all visitors.

## Resume here — 2026-12-04

- Active checkout: `C:/Exodus/Projects/portfolio-giovani`, branch `main`. The full Retro Neo design was recovered from the separate `D:/Exoduseus/Skopos/portfolio-giovani-push` checkout and is already committed and pushed as `c374c97`. Do not repeat the earlier mistake of treating the old Original layout as the complete design. Historical notes below describe intermediate states and are superseded by this handoff.
- Current working tree contains **uncommitted, unpushed** follow-up work: Retro Neo default for new visitors (saved choice honored); animated theme picker with motion toggle removed; first-visit tutorial; pixel completion after 75% scratch; portrait chatbot; larger Retro Neo project preview; revised mobile hero and Dynamic Portal; varied scene tickers. FAQ copy was previously committed. See [PRD](docs/PRD.md) and [plan](docs/PLAN.md).
- Last validation: production build and TypeScript passed; lint for changed components passed with three existing `img` warnings. The Gemini chat route answered “My name is Bagus Gio, you can call me Gio.” and rejected an empty message with HTTP 400. A browser runtime setup error (`sandboxPolicy` missing) prevented visual checks; do not claim the UI or mobile interactions were visually verified.
- The user will perform visual checks themselves and explicitly asked the agent to continue without visual checks. Rechecked TypeScript and changed-component lint (three existing image warnings), verified the chatbot response again, and stopped touch gestures inside the chat from triggering scene navigation; messages now scroll to the newest response.
- Next: incorporate the user's visual feedback when provided. The chatbot key is in local `.env.local`; never display or commit it. Vercel requires its own `GEMINI_API_KEY` setting, and the public chat route has no shared rate limiter. Preserve existing work and do not assume permission to push.

## Session: 2026-12-03 — Project documentation and interaction direction

- Reapplied requests to recovered Retro Neo: 75% pixel scratch completion, FAQ data, animated art-style picker without a motion toggle, first-visit tutorial, portrait chatbot, larger project preview, mobile hero and portal layout, section-specific circular/vertical/stripe tickers, and Retro Neo as the default while honoring a saved choice. Production build, TypeScript and changed-file lint pass (three image warnings). End-to-end chat returned the requested Gio introduction and empty input returned 400. Browser automation setup failed with a sandbox metadata error, so visual and mobile interaction verification remain outstanding.
- Recovery: the previous statements that the scratch scene and Dynamic Portal did not exist were wrong for the intended design. The full design was in `D:/Exoduseus/Skopos/portfolio-giovani-push` (commit `68cc457`) and `portfolio-giovani-revamp`, separate from the older `C:/Exodus/Projects/portfolio-giovani` checkout. Recent changes were committed to the older layout in `ef3a275` and pushed; they were not integrated into the Retro Neo design. Restored the design's changed source and required runtime assets from the local `portfolio-giovani-push` checkout into the current working tree; preserved commit `ef3a275`. Production build and TypeScript pass; targeted lint has two existing image warnings. Browser visual verification was blocked by a browser runtime setup error. Restoration is local and uncommitted, not deployed. Reapply and verify the recent feature requests against the restored Retro Neo design before claiming them complete; the current restored layout does not wire in the previously created chatbot or tutorial.
- Mobile request: remove Explore and Let's Talk from the hero, move the portrait higher and layer floating cards below it, and place the first four Dynamic Portal columns on the portal's row. The checked-out hero has no Explore/Let's Talk buttons, and its mobile navbar is a hamburger drawer with no four-column portal. Asked for the URL of the version being viewed before changing an unrelated layout; no mobile layout changes made yet.
- User supplied earlier requirements not previously visible in this session: vary ticker designs by section (circular, tilted vertical, flying word stripes); put a horizontal ticker below the hero portrait's circular frame; make the speech bubble by Giovani's head the AI chatbot, answering in his voice. Removed the hero ticker's tilt, moved the new chat control beside the portrait and set its assistant prompt to reply in Gio's voice. The remaining section-specific ticker treatments and visual verification are outstanding. Changed-file lint and TypeScript pass. A direct Gemini 3.5 Flash-Lite request returned HTTP 200 with the configured key; the application route still needs an end-to-end test outside the sandbox network restriction.
- User requested animation for the art-style dropdown and removal of a motion on/off control. Added open/close animation with reduced-motion support. No motion on/off control exists in the current checkout, so none could be removed.
- Chatbot request: user wants an AI chatbot using a free tier if possible. Added a portfolio-focused chat UI and server-side Gemini route while scope is clarified. Changed-component lint and TypeScript pass. A direct test of Gemini 2.5 Flash returned HTTP 404; switched to Gemini 3.5 Flash-Lite because the earlier model may be unavailable to new projects. Live responses still require verification; free quota depends on the Google account. No shared application-level rate limiting is implemented, and questions are independent. See README and [system design](docs/SYSTEM_DESIGN.md).
- The user clarified that the existing top navbar is the Dynamic Portal. Added a two-step first-visit tutorial after the splash, with a dimmed page, highlighted controls, dotted connector, keyboard controls, and locally persisted completion. Changed-component lint and TypeScript pass; visual and interaction checks remain outstanding.
- User requested a first-visit, two-step tutorial for the art-style selector and hidden Dynamic Portal navbar, with a darkened background, highlighted targets and dotted connectors. Recorded requirements and steps in the [PRD](docs/PRD.md) and [plan](docs/PLAN.md). The current checkout has an art-style selector but only a conventional navbar/mobile drawer, and no Dynamic Portal implementation was found; asked where that version is or whether to build it. Tutorial not yet implemented.
- User requested a pixel refresh transition at 75% scratch completion and FAQ copy that reflects both Figma collaboration/pixel-perfect implementation and independent art-style design. Updated the FAQ copy. No scratch implementation or 75% threshold found in the current checkout or saved stash; its location is needed before that animation can be implemented. See [PRD](docs/PRD.md) and [plan](docs/PLAN.md).
- Implemented the project highlight direction: enlarged the featured carousel's active card, fit the complete GIF frame without zooming or cropping, compacted the card and summary, and put longer details behind a native disclosure. The shared carousel defaults remain unchanged for other sections. TypeScript and lint for the changed components pass; full lint reports existing ref-during-render errors in AboutSection and an unused import warning in TestimonialSection. Visual and interaction checks remain outstanding.
- Project highlight brainstorm: the user wants the GIF to take more of the available screen in the project window, with smaller, more compact text and information. Inspected `FeaturedProjects`, `ProjectCarouselCard`, and `CardCarousel`: the active preview uses 34% of desktop carousel width or 60% on mobile; the GIF is cropped and scaled, and detailed information appears below. Recorded the direction and open layout question in the [PRD](docs/PRD.md) and [plan](docs/PLAN.md); no implementation yet.
- Brainstorm clarification: the user says scratch is for the art-style archive, technically the “send section.” The exact section reference and scratch behavior still need clarification; recorded in the [PRD](docs/PRD.md).
- The user wants each portfolio section to have a distinctive interactive experience related to the art-style direction, and wants brainstorming preserved during the session.
- Inspected the home-page section list and interaction handlers. About includes draggable mobile tickers and a map magnifier; Skills and Projects have carousels; Why Me expands comparisons; Testimonials supports swipe/navigation; FAQ expands answers; Contact has a form and feedback modal. The checked-in notes and section code did not reveal the earlier section-by-section brainstorm or a scratch interaction.
- Added [project working rules](AGENTS.md), a [PRD](docs/PRD.md), [system design](docs/SYSTEM_DESIGN.md), [data model](docs/DATA_MODEL.md), and [step-by-step plan](docs/PLAN.md). The existing project has no application database, so the data-model document explains why a database ERD does not apply.
- Next: clarify the archive's scratch behavior and the “send section” reference and recover prior ideas, record section concepts and decisions as they are discussed, then design, implement, and validate agreed changes. No new section interaction has been implemented in this documentation update.
- Validation: inspected the current section list, interaction handlers, art-style provider, notes, and git status; documentation-only change.

---

## Session: 2026-05-03

### Completed this session
- [x] Full codebase audit — all files read and analyzed
- [x] Created `CLAUDE.md` — architecture guide, commands, known issues
- [x] Created `fixes.md` — 27 issues catalogued with file paths and fixes
- [x] Architecture scored at **6.0 / 10** (see rating breakdown below)

### Architecture Rating — 2026-05-03

| Dimension | Score | Notes |
|-----------|-------|-------|
| Folder structure | 7/10 | Clean Next.js layout; missing types/ dir |
| Component design | 6/10 | Carousel pattern duplicated; page.tsx forces CSR |
| Data management | 7/10 | Good data.ts pattern; several components ignore it |
| Code quality | 6/10 | Dead import, dead code, placeholder data in prod |
| CSS / design system | 5/10 | Two conflicting token systems; 3 dark mode mechanisms |
| Performance | 6/10 | Unoptimized img tag, no debounce, infinite loops |
| Accessibility | 4/10 | No reduced-motion, cursor:none, no ARIA on modal |
| TypeScript | 7/10 | Strict mode; satisfies keyword; some casts |
| SEO | 5/10 | Only basic title/description; no OG/Twitter/sitemap |
| Testing | 0/10 | No tests at all |
| **Overall** | **~6/10** | |

---

## To-Do List (prioritized)

### P0 — Broken in production right now
- [x] **Fix broken testimonial icons** — logos defined in data.ts but never rendered by component; not a runtime 404 (downgraded, cleaned up in audit)
- [x] **Fix .gradient-primary / .text-gradient CSS** — classes never used in any component; not causing visible bugs (downgraded)
- [x] **Fix corrupted Tailwind class** — `AboutSection.tsx:490` fixed: `bg-black/20` ✓ (2026-05-03)
- [x] **Replace example.com project links** — projects 5 & 6 set to `#` pending real URLs (2026-05-03)

### P1 — Dead code & data consistency
- [x] Delete unused import `{ sub }` from `data.ts:7` (`fixes.md` #6) — done 2026-05-03
- [x] Remove `const [, forceUpdate] = useState(0)` from `AboutSection.tsx:205` (`fixes.md` #7) — done 2026-05-03
- [x] Remove `#__next` CSS block from `globals.css` (`fixes.md` #8) — done 2026-05-03
- [x] Consolidate `contactData.socials` — real URLs added, Footer reads from data.ts (`fixes.md` #5, #16) — done 2026-05-03
- [x] Wire `WhyMeSection.tsx` to use `whyMeData` from data.ts — added `detail` + `ComparisonItem` interface, removed local array (`fixes.md` #14) — done 2026-05-03
- [x] Fix `SplashScreen.tsx` to use `heroData.name` + `heroData.badges[0]` (`fixes.md` #15) — done 2026-05-03
- [x] Remove duplicate ticker item in `heroData.ticker` — replaced with 'Next.js Developer' (`fixes.md` #17) — done 2026-05-03

### P2 — Architecture / refactor
- [x] Fix `page.tsx` — `<SplashGate>` client component created; page.tsx is now a server component (`fixes.md` #19) — done 2026-05-04
- [x] Resolve dual CSS token system — removed 8 dead semantic tokens from `@theme` (overridden by `@theme inline`); fixed `.gradient-primary`/`.text-gradient` to use valid primary tokens (`fixes.md` #20) — done 2026-05-04
- [x] Dark mode — kept `@custom-variant dark` (used by Skeleton `dark:` utility); removed dead color vars from dark `@media` block, kept shadow overrides (`fixes.md` #21) — done 2026-05-04
- [x] Extract `<CardCarousel>` — generic render-prop carousel; SkillSection and ProjectSection now ~60% smaller (`fixes.md` #12) — done 2026-05-04
- [x] Move `NavButton` to `src/components/ui/NavButton.tsx` (`fixes.md` #11) — done 2026-05-04
- [x] Extract `<ContactInfoList>` from ContactSection (`fixes.md` #13) — `src/components/ui/ContactInfoList.tsx` created 2026-05-03
- [x] Move Formspree endpoint to `.env.local` as `NEXT_PUBLIC_FORMSPREE_URL` — done 2026-05-03; `.env.local` added to `.gitignore`

### P3 — Performance & accessibility
- [x] Debounce resize listener in `HeroSection.tsx` (`fixes.md` #22) — done 2026-05-03
- [x] Replace `<img>` with `<Image>` for profile photo in HeroSection (`fixes.md` #23) — done 2026-05-03
- [x] Add `@media (prefers-reduced-motion)` for ticker animations (`fixes.md` #25) — added to `globals.css` 2026-05-03
- [x] Fix `cursor: none` → `cursor: zoom-in` on map card (`fixes.md` #24) — `AboutSection.tsx:591` done 2026-05-03
- [x] Add aria-label to star ratings in HeroSection + TestimonialsSection (`fixes.md` #26) — done 2026-05-03
- [x] Add `role="alertdialog"` + `aria-modal` + `aria-labelledby` to contact form modal (`fixes.md` #27) — `ContactSection.tsx` done 2026-05-03

### P4 — SEO & polish
- [x] Add OpenGraph + Twitter card metadata in `layout.tsx` — done 2026-05-03; metadataBase set to portfolio-giovani.vercel.app
- [x] Add `robots.txt` and `sitemap.xml` to `/public` — done 2026-05-03
- [x] Update README.md — replaced Next.js boilerplate with actual project docs 2026-05-03
- [x] Remove unused shadcn sidebar/chart CSS tokens from globals.css (`fixes.md` #9) — done 2026-05-03
- [x] Remove dead `footerData` export (`fixes.md` #10) — removed from `data.ts` 2026-05-03

### P5 — Future
- [ ] Add unit/integration tests (Vitest + Testing Library)
- [ ] Add Lighthouse CI to track performance scores
- [ ] Consider adding a resume/CV download link

---

*Last updated: 2026-05-03 (P2 + P3 + P4 complete)*
