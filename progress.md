# progress.md — Development Log

## Session: 2026-12-06 — Mobile hero refinements

- Objective: increase the floating-card gaps by 5%, make the closed Let's Talk button 5% smaller and move it right, and raise the horizontal ticker behind the portrait. Updated mobile CSS; production build and diff check pass. Visual review on a device remains the next step; no blockers.

## Session: 2026-12-04 — Intro and deployment report

- Rebuilt the coming-soon pages without the previous boxed, hard-shadow styling. Cosmic Sketch now uses an original illustrated splash-art galaxy; Pixelazed uses an original HD-2D-inspired forest with a pixel traveler and dimensional trees, following the Octopath Traveler reference. Production build and targeted lint pass. Browser preview could not connect, so desktop/mobile visual verification is pending.

- Revamped Cosmic Sketch as a colorful sketchbook galaxy and Pixelazed as a pixel-heavy 2D game scene with a dimensional object. Both retain the coming-soon message and style picker. Production build and targeted lint pass (one existing image warning); visual device review remains pending.

- Scratch refresh investigation: the 75% handler bypassed animation when the operating system requested reduced motion even though portfolio motion was enabled. Aligned it with the portfolio motion setting and made the pixel cover start fully visible before clearing; motion-disabled mode still reveals immediately. TypeScript and targeted lint pass with one existing image warning; device visual confirmation is pending.

- Clarified Pixelazed's planned direction as 2D pixel art with 3D assets inspired by 2D/3D games. Updated its coming-soon page with a pixel-style game scene and dimensional object; the full experience remains future work. TypeScript and targeted lint pass, with one existing image warning; visual review remains pending.

- Increased the mobile hero title by 2 pixels and enlarged and lowered the portrait, moving the ticker down to accommodate it. Visual review remains pending.

- Mobile hero ticker now displays “AI AGENT” and “ORCHESTRATOR” as separate items, while desktop retains its existing wording. Visual review remains pending.

- Corrected the MoonByte CV's tech-stack line spacing and title-cased its MoonByte project descriptor; visually checked the updated PDF.

- Updated the MoonByte CV headline to “Product Engineer | Frontend, Custom Design & Applied AI” and made its frontend tech-stack label bold to match the other labels. Visually verified the PDF.

- Restored the mobile hero's label above the title and shifted the portrait, cards, closed chat and ticker down to make room. Visual review remains pending.

- Mobile ticker still showed overlapping words after the earlier adjustment. Reworked each repeated segment as an explicit, non-shrinking flex row with separate spacing for separators and removed the layer promotion; visual verification remains outstanding.

- Corrected the mobile open-chat pointer to attach to the bottom edge toward the left; the previous change only moved it down the right edge. Visual review is pending.

- Updated the existing MoonByte remote CV in Documents/Gio/CV with “Product Engineer | Frontend Engineering & Custom Design” positioning and a stronger custom-frontend summary. Preserved its project details and one-page layout; visually checked the rendered PDF.

- Updated the current freelance career title to Product Engineer and refreshed the browser, Open Graph, and Twitter metadata to “AI Product Engineer | Front-end Heavy Custom Design.” Aligned current bio and project references; kept the historical role unchanged. Production build and targeted lint pass; third-party link preview caches may take time to refresh after deployment.

- Reduced and raised the desktop hero's circular backdrop to remove excess space below the portrait. Mobile styling is unchanged; visual review remains pending.

- Mobile ticker overlap report: prevented the repeated ticker segments from shrinking so each phrase retains its full width while scrolling. CSS reviewed; visual confirmation is pending.

- Mobile chat: constrained the close-up to its portrait wrapper, made the open chat window slightly smaller, and moved its side pointer toward the bottom. Desktop portrait overflow is retained. CSS reviewed; visual review remains pending.

- Chat close-up: allowed the portrait to extend beyond its crop wrapper and preserved the full image proportions, while keeping the pixel wipe clipped to the portrait area. Visual review remains pending.

- Changed the desktop left/right keyboard hint text to black and raised the open-chat portrait above the hero's decorative layers and floating cards, keeping the chat controls accessible. CSS reviewed; visual review remains pending.

- Slowed the horizontal hero ticker by approximately 15%, from a 15-second cycle to 17.65 seconds. Visual review remains pending.

- Cosmic Sketch and the new Pixelazed (2D / 3D) style now show distinct coming-soon landing pages with a style picker. Both choices persist in the existing browser preference; the incomplete Cosmic experience remains available in code for future work. Production build, targeted lint and TypeScript pass; visual review remains pending.

- Portal follow-up: desktop now keeps one row with command at the left end and art-style picker at the right; the center D-pad transitions to GIO on both desktop and mobile, with reduced-motion support. Targeted lint and TypeScript pass; visual review remains pending.

- Adjusted the horizontal hero ticker to a 15-second cycle after the 10-second version felt too fast. Visual review remains pending.

- Commit preparation: production build passes. The existing uncommitted Cosmic Sketch page references `/assets/cosmic-sketch/cosmic-gio.png`, which is missing from this workspace; its hero image needs to be supplied before that theme is complete. Local VS Code settings are excluded from the commit.

- Doubled the horizontal hero ticker's scroll speed and gave the three floating-card loading bars distinct animation durations. CSS reviewed; visual review remains pending.

- Increased the horizontal hero ticker weight and speed. Gave the mobile floating-card labels more room and adjusted selected hero headlines so wrapped words do not overlap. Visual review remains pending.

- Dynamic Portal: grouped the command and art-style controls inside the expanded panel and centered the navigation tabs around the trigger. Desktop uses a dedicated controls row; mobile places the controls below the tabs. Targeted Navbar lint passes; visual review remains pending.

- Lightened the hero's horizontal ticker type on desktop and mobile, with a smaller, lighter mobile treatment. CSS reviewed; visual review remains pending.

- Raised the closed mobile Let’s Talk button another 40 pixels; visual review remains pending.

- Moved the closed mobile Let’s Talk button a further 35 pixels up and 15 pixels right; visual review remains pending.

- Raised the closed mobile Let’s Talk button a further 50 pixels; visual review remains pending.

- Mobile follow-up: raised the closed Let’s Talk button beneath the portrait's head, turned its pointer downward, and slightly reduced the description font. Scoped to mobile; visual review remains pending.

- Mobile hero: removed the kicker, reduced and raised the title, returned the description below it, and placed the closed chat below the portrait with an upward pointer. Floating-card selections on both screen sizes now reset to the default copy after seven seconds; another selection restarts the timer. TypeScript passes and targeted lint has one existing image warning; visual review remains pending.

- Mobile hero follow-up: shifted the portrait left, moved the closed chat right and much higher, reduced and raised the three cards, and moved the horizontal ticker up beneath the portrait with the description below it. Scoped the positioning to mobile and retained the open-chat layout. CSS reviewed; visual device review remains pending.

- Tutorial: added a third Retro Neo step for mobile swipes and desktop arrow keys. A local-storage timestamp makes the tour eligible again on a visit 24 hours after it was shown, including for visitors with the old permanent completion flag. Targeted ESLint and TypeScript pass; visual review is pending.

- Correction: the requested first portrait is Original jacket, not Retro kemeja. Made Original jacket the first option and default, and reset the old saved portrait once so existing browsers receive it; subsequent choices still persist. Confirmed the image asset exists and targeted ESLint passes.

- Mobile hero refinement: moved the portrait higher and placed the changing description below it, raised and shifted the closed chat left, and kept the three cards at their existing positions. The open chat retains its copy-area placement. CSS layout and responsive overrides inspected; visual review on mobile remains pending.

- Added desktop keyboard hints outside the Dynamic Portal for the Retro Neo previous and next slides. They hide while the portal is expanded and on touch/smaller screens; the existing arrow-key navigation remains unchanged. Targeted Navbar ESLint passes; visual review is pending.

- Hero portrait default: the first selector option, Retro kemeja, is the default. The initial state now derives from the first option; an explicitly saved portrait remains in effect on that browser. Verified the selection and storage paths by inspection; targeted ESLint did not finish.

- Current request: create a completely new, highly colorful galaxy/splash-art/sketch style. Named the new direction Cosmic Sketch; planning a dedicated responsive experience using shared content, its own illustrated hero, and interactive sections. Existing default and saved theme choices must remain intact.

- User reported the career node animation felt slow and directed us to his CV under Documents/Gio. The latest ATS Final CV lists founder and operations lead at Kolonial Kofie, Dec 2020–Feb 2024 in Cirebon, managing operations, supply chain and retail strategy, with lessons informing TCS Coffee. User calls it Kolonial Koffie; retained that spelling. Older CVs differ on the start year. Replaced the placeholder using the latest CV and made the career animation shorter and smoother.
- User also requested an ITB graduation node with exchanges at NYUST and UPM. Added the degree and exchanges from the CV. Described ITB as a leading Indonesian university: QS World University Rankings 2027 places it fourth among Indonesian universities, so an unqualified current top-three claim would be misleading.
- Production build and targeted lint pass for the career updates; user will review timeline animation visually. Follow-up commit requested.

- User asked for VanGio to sound more like him: analytical, punchy and kind, with a little sarcasm if provoked. Updated the assistant instructions and greeting while keeping its identity and fact-grounding clear. User requested a commit.
- Production build and targeted lint pass for the personality update. Live Gemini personality and visual changes remain for user review; Kolonial Koffie's role, dates and duties are still pending.

- Current request: stop the hero cards' automatic grey cycling, use grey on hover, close the chat and show selected card copy when a card is clicked, and lengthen the bubble pointer toward the hero.
- Implemented the hover/focus color, card-triggered chat closure and copy change, and longer speech pointer. Production build passes; targeted lint has one existing image warning. User will review the layout and interaction.

- Current request: add Kolonial Koffie to career history, animate the career description dropping from a dotted connector beneath the selected node, and add evidenced technologies and skill-specific pixel icons to the toolkit. Asked for Kolonial Koffie role, dates and duties; no details were found in this checkout.
- Added Kolonial Koffie as a career node with explicitly pending role, dates and description rather than inventing them. Both career layouts handle its missing logo. Awaiting the user's details for the final copy.
- Added 11 skills supported by portfolio project, FAQ and career records, with distinct pixel illustrations for all 20 skills. Career nodes now connect to a dropping chapter with a dotted line. Production build and targeted lint pass; user will review visuals.

- User reports the skill and Approach pixel transitions are still absent and asks for clearer Approach copy about solving problems through a product. The previous CSS explicitly hid the skill effect and disabled the page turn under system reduced motion despite the portfolio motion context being on; that setting may explain the report but has not been confirmed on the user's device. Adding a visible page-turn pixel effect and aligning these transitions with enabled portfolio motion.
- Added a full-spread pixel refresh on Approach page changes, restored the skill refresh when portfolio motion is on even under system reduced motion, and rewrote the Approach introduction around solving real problems through products. Production build and targeted lint pass; user visual confirmation is outstanding.

- User changed the hero chat direction: on desktop as well as mobile, opening Let’s Talk should replace the hero title and description with the chatbot window. The waiting state should animate three squares to communicate that a reply is loading.
- Implemented the chat in the hero copy area on desktop and mobile, with a three-square waiting animation and reduced-motion fallback. Production build and targeted lint pass; user will review the layout and animation visually.

- User requested tutorial order be Dynamic Portal first, then the repositioned art-style picker, and reported unreadable unselected picker text. Updated tutorial steps, portal state and moving-target tracking, and fixed option contrast; user will review the visual result.
- Production build and targeted lint pass for the tutorial, chat, and API updates. Tutorial tracking now follows the portal's opening animation and selects a visible target; actual visual placement and live Gemini identity remain to be reviewed.

- User requested a smaller, higher open chat bubble and renamed the assistant VanGio. Updated the greeting, visible labels, and Gemini system instruction so the assistant identifies as VanGio created by Gio.
- Production build and targeted lint pass for the VanGio changes. User will review the position and size; live Gemini behavior has not been retested for the new instruction.

- User reports the selected-skill pixel refresh is still not visible. They want the Approach book's left page to display chapter-specific animated pixel art and more chapters, including problem identification, converting client needs into features, performance and safety, and a final unique visual direction.
- User also wants the art-style picker beside the last portal tab, with a slide-down dropdown instead of a fade.
- User requested another small desktop adjustment to move the Let’s Talk bubble right and up; updated its anchor.
- Updated the skill window to restart a full pixel-cover reveal for every selection, expanded the book to seven chapters with animated pixel artwork for each, and placed the art-style picker directly after the last portal tab with a sliding menu. Production build and targeted lint pass; user will review visuals. Reduced-motion settings disable the decorative skill and book animations.

- Updated the shared MoonByte project preview to the newly supplied vibe-selector GIF; retained the earlier GIF as a separate asset.

- Current request: play a pixel transition each time the selected skill loads, and turn Approach into an animated flipping book with cartoon-like stepped frames.
- Additional request: scale all GIF previews in the project windows to 105%, with slight edge cropping.
- User asked about the GSAP pixel cursor trail. The prior trail used CSS and small low-contrast pixels; installed GSAP and switched the decorative trail to larger, high-contrast stepped pixels while retaining reduced-motion behavior.
- Implemented the skill-window pixel refresh, stepped page-turn book with accessible chapter controls, and 105% GIF preview scale. Production build and targeted lint pass (one existing image warning). npm's install audit reports 17 dependency advisories, including 2 critical; not investigated in this change. Visual review is pending with the user.

- Current request: add a case-insensitive `expeliarmus` command box to the expanded Dynamic Portal, unlocking a selector that changes the actual hero portrait. Create another portrait with a cooler expression and less shiny, more cel-shaded skin; preserve existing images.
- Additional archive feedback: Cyber Viber needs a smaller circle and moving square particle; Retro Neo's preview is too zoomed in and its tickers still appear stationary.
- Added the command and persistent portrait selector, plus a separate cool cel-shaded image. Reduced Cyber Viber's orbit and added its drifting square; adjusted Retro Neo image scale and fixed the ticker track's writing mode. Production build and targeted lint pass (existing image warnings); user will review visuals and interaction.

- Current request: make the 75% scratch completion visibly refresh into the full image using pixels, and add buttons under the description to revisit unlocked styles. Unlocks will stay available across scene navigation during this page session; reduced motion will complete immediately.
- Additional archive feedback: move Cyber Viber's circle left and down; enlarge Retro Neo's hero preview and animate its tickers; add floating cards to Moony-logy.
- Implemented full-card pixel refresh, session-scoped unlocked style buttons, and all three preview refinements. Production build passes and targeted lint has two existing image warnings. Visual and interaction review remains with the user.

- User refined the portrait: keep a black-and-white retro kemeja with a high collar, and make the hair wavy rather than curly. Generating a separate version and keeping earlier assets.
- Generated the separate kemeja portrait and switched the hero to it. The production build passed after the swipe and positioning changes; the user will visually review the final image and layout.

- Current request: create and use another black-shirt hero portrait with a relaxed pose, face angled toward the laptop and eyes toward the camera; hide the hero's extra caption on mobile and disable up/down scene navigation.
- Created and selected a separate relaxed portrait, reinforced the mobile caption hiding, removed vertical scene-swipe navigation, and moved the desktop chat bubble right and up after user feedback. Original portrait assets remain intact; user will review the visuals.

- Created a separate black-shirt version of the Retro Neo hero portrait with the built-in image generation tool and switched the hero to it; the original portrait remains intact. User will review it in the site.

- Desktop hero feedback: move the chat bubble left of the head between the portrait and title, and keep the top of the head visible in the chat close-up. Shifted the desktop anchor left and used a top-anchored close-up with headroom. The user will review the positioning and crop visually.

- Mobile hero feedback: hide the caption beneath the description and move the portrait, floating cards, and chat button down together. User also reports MoonByte still shows the old project preview; investigating the served project data and GIF.
- Applied the mobile spacing adjustment. The local server's JavaScript points MoonByte to the supplied GIF and the served file matches the local GIF byte for byte (840 frames, approximately 14 MB); visual playback and the user's viewing location remain unconfirmed. The changes are uncommitted and therefore not yet deployed.

- Current request: shrink and move hero chat beside the head at ear level; extend it to the left with Dynamic Portal-style animation, and restrict the pixel refresh to the hero image area.
- Implemented a smaller, portrait-anchored chat with portal easing and a portrait-contained pixel wipe. Production build passes and targeted lint has one existing image warning; the user will assess positioning and animation visually.

- Replaced MoonByte's featured project preview image with the GIF supplied by the user. The original GIF is approximately 14 MB; visual review is left to the user.

- Current request: add a Retro Neo cursor with pixel trails and add TCS Coffee with a coming-soon GIF placeholder. GSAP was considered; use the existing stack and a small pointer effect because this does not need a new animation dependency. Project details and link remain unspecified.
- Implemented pixel cursor assets, a bounded decorative mouse trail with reduced-motion support, and TCS Coffee in shared project data with coming-soon media in both art styles. Targeted lint has no errors (one existing image warning); user will review the visuals. Project details, link, and GIF are still needed.

- User reported the portrait close-up centered on the chest, the expanded chat covered floating cards, and the hero ticker appeared above the circle. Adjusted the close-up to crop from the image's top, anchored desktop chat expansion leftward from the original bubble and slightly down, and placed the ticker behind the hero artwork. Production build passes; the user will review the visual result.
- User reported the “Let's talk” control was not above the hero's head and did not read as a speech bubble. Repositioned it above the desktop portrait with a visible downward pointer; retained the requested left-of-portrait mobile placement and added a pointer toward the portrait.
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
