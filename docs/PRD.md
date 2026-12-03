# Portfolio product requirements

## Purpose

Present Bagus Giovani's work, skills, experience, and contact information in a personal, interactive portfolio.

## Current scope

The home page contains Hero, About, Skills, Why Me, Projects, Experience, Testimonials, FAQ, and Contact. It also offers a persistent art-style selector: Original, Moony-logy, Cyber Viber, and Retro Neo. Content is primarily maintained in `src/lib/data.ts`.

## Interaction direction

**Recovery correction:** the full Retro Neo design was located in the separate local `portfolio-giovani-push` checkout and restored into this workspace. Earlier statements below that the scratch scene or Dynamic Portal could not be found described the wrong checkout and are superseded. Changes made to the older layout must be reconciled with the restored design; presence of code alone does not mean a request is integrated into Retro Neo. The restored theme supports Original and Retro Neo, while the archive showcases MoonByte art styles.

The user wants ticker treatments to vary by section, including circular text, tilted vertical text, and flying word stripes instead of repeating horizontal strips. In the hero, the ticker should be a horizontal layer below the circular portrait frame. The chatbot should open from the speech bubble by Giovani's head and answer in his voice, including “My name is Bagus Gio, you can call me Gio.” The exact mapping of the other ticker treatments to sections is not yet agreed.

### Portfolio chatbot

The user wants an AI chatbot and prefers a free tier. Default scope is answering questions about Giovani and the portfolio; broader scope is pending clarification. Use a server-side API key, ground answers in portfolio content, and handle missing configuration and exhausted quotas gracefully. Google Gemini offers a limited free tier; availability and limits depend on the account and may change. No API key should be committed or sent to the browser.

### First-visit tutorial

On a visitor's first visit, show a two-step tutorial after the splash: first identify the art-style selector, then explain the Dynamic Portal navigation. Dim the rest of the page, highlight the relevant control and tutorial window, and connect them with dotted lines. Support desktop and mobile, keyboard navigation, dismissal, reduced motion, and persistence of completion. The user clarified that the current top navbar is the Dynamic Portal.

For mobile, the user requests removing Explore and Let's Talk from the hero, moving the portrait closer to the top, placing floating cards beneath the portrait in the layer order, and keeping the first four Dynamic Portal columns on the same row as the portal. The current checkout does not have those buttons or a four-column mobile portal; identify the version being viewed before implementing those changes.

The user requests a pixel refresh animation when the art-style archive scratch reveal reaches 75%, so the remaining area transitions naturally instead of abruptly jumping to 100%. The scratch implementation is not present in the current checkout; locate it before changing the effect. The FAQ should communicate both pixel-perfect Figma collaboration and Giovani's ability to create his own art style and design independently.

The user wants each section to feel interactive and unique, in the context of the art-style experience. The user clarified that the scratch interaction is for the art-style archive, described as technically the “send section.” The exact meaning of “send section” and the interaction details need clarification. The rest of the earlier brainstorming could not be recovered from the checked-in notes or section code; do not treat a new interpretation as an agreed design.

Existing interaction baseline: About has draggable mobile tickers, photo controls and a map magnifier; Skills and Projects use carousels; Why Me expands comparison details; Testimonials has swipe and navigation controls; FAQ expands answers; Contact has a form and feedback modal. Hero and Experience use animation and links/content. These are observations, not a complete design specification.

### Project highlight: proposed visual hierarchy

The user wants the project window to prioritize the GIF, using more of the available screen area for the project visual, with smaller, less space-consuming text and information. Keep the project information accessible and legible. The current implementation uses a larger in-section preview and a compact expandable details panel.

The featured carousel gives the center card 64% of the carousel width on desktop and 84% on mobile. The complete GIF frame fits within its preview, and the selected project's longer details are available below in an expandable panel. The shared carousel and card retain their original behavior outside the featured section.

## Acceptance criteria for future section work

- Record each section's agreed concept and interaction, including how it relates to the art styles, before implementing it.
- Preserve the section's content and primary purpose; make interaction discoverable and usable with keyboard, touch, and pointer where applicable.
- Account for reduced motion, responsive layouts, performance, and existing functionality; verify the relevant behavior and document results.

## Open questions

- What does “send section” refer to, how should the art-style archive's scratch interaction work, and what were the previously discussed ideas for the other sections?
- Should interactions differ by selected art style, or should a section's interaction remain consistent across styles?
- Would a separate full-screen viewer be useful in addition to the enlarged in-section GIF preview?

See [implementation plan](PLAN.md), [system design](SYSTEM_DESIGN.md), and [progress](../progress.md).
