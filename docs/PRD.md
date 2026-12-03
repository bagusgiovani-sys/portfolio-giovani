# Portfolio product requirements

## Purpose

Present Bagus Giovani's work, skills, experience, and contact information in a personal, interactive portfolio.

## Current scope

The home page contains Hero, About, Skills, Why Me, Projects, Experience, Testimonials, FAQ, and Contact. It also offers a persistent art-style selector: Original, Moony-logy, Cyber Viber, and Retro Neo. Content is primarily maintained in `src/lib/data.ts`.

## Interaction direction

The user wants each section to feel interactive and unique, in the context of the art-style experience. The user clarified that the scratch interaction is for the art-style archive, described as technically the “send section.” The exact meaning of “send section” and the interaction details need clarification. The rest of the earlier brainstorming could not be recovered from the checked-in notes or section code; do not treat a new interpretation as an agreed design.

Existing interaction baseline: About has draggable mobile tickers, photo controls and a map magnifier; Skills and Projects use carousels; Why Me expands comparison details; Testimonials has swipe and navigation controls; FAQ expands answers; Contact has a form and feedback modal. Hero and Experience use animation and links/content. These are observations, not a complete design specification.

### Project highlight: proposed visual hierarchy

The user wants the project window to prioritize the GIF, using more of the available screen area for the project visual, with smaller, less space-consuming text and information. Keep the project information accessible and legible. This is a brainstorming direction; the exact layout and whether “full screen” means a larger preview or a fullscreen viewer remain open.

Current implementation: the featured carousel gives the center card 34% of the carousel width on desktop and 60% on mobile. Its GIF uses a cropped `object-cover` preview with additional scaling, while the selected project's longer details appear in a separate panel below. The shared carousel and card are also used elsewhere, so changes should account for their other uses.

## Acceptance criteria for future section work

- Record each section's agreed concept and interaction, including how it relates to the art styles, before implementing it.
- Preserve the section's content and primary purpose; make interaction discoverable and usable with keyboard, touch, and pointer where applicable.
- Account for reduced motion, responsive layouts, performance, and existing functionality; verify the relevant behavior and document results.

## Open questions

- What does “send section” refer to, how should the art-style archive's scratch interaction work, and what were the previously discussed ideas for the other sections?
- Should interactions differ by selected art style, or should a section's interaction remain consistent across styles?
- For project highlights, should the GIF fill a larger area within the section or open in a full-screen viewer? How should the detailed information be revealed or arranged?

See [implementation plan](PLAN.md), [system design](SYSTEM_DESIGN.md), and [progress](../progress.md).
