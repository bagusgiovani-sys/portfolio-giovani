# Portfolio product requirements

## Purpose

Present Bagus Giovani's work, skills, experience, and contact information in a personal, interactive portfolio.

## Current scope

The home page contains Hero, About, Skills, Why Me, Projects, Experience, Testimonials, FAQ, and Contact. Its persistent art-style selector offers Original, Retro Neo, Cosmic Sketch, and Pixelazed. Retro Neo is the default for new visitors, with explicit saved choices retained. The scratch archive showcases MoonByte's Moony-logy, Cyber Viber, and Retro Neo. Content is primarily maintained in `src/lib/data.ts`.

Cosmic Sketch and Pixelazed display distinct responsive coming-soon pages. Cosmic Sketch uses expressive splash art, sketchwork and cel shading. Pixelazed takes its direction from HD-2D games such as Octopath Traveler: 2D pixel-art elements within richly lit dimensional environments with trees and depth. Each page offers the style picker so visitors can return to available styles. Their full experiences remain future work.

## Interaction direction

The closed hero chat sits beside the portrait. Opening it replaces the title and description with the conversation window on desktop and mobile; the portrait refresh pixels stay inside the image area. Show an animated three-square thinking indicator while waiting for a reply.

Hero cards turn grey on hover or keyboard focus. Selecting a card closes the chat if necessary and reveals that card's title and description for seven seconds; each selection restarts the timer before the default title and description return. On mobile, the description sits below the smaller title, the kicker is hidden, and the closed chat sits beneath the portrait's head with a downward pointer.

On mobile, hide the extra caption beneath the hero description and give the portrait, floating cards, and chat bubble more space below the copy. MoonByte's project preview uses the supplied GIF.

The hero portrait has a relaxed variation, with a black-and-white high-collared retro kemeja, wavy hair, the face angled toward the laptop and eyes toward the viewer. Vertical swipes scroll within a scene rather than changing scenes; horizontal navigation remains available.

The expanded desktop Dynamic Portal keeps its tabs in one row, with the command at the far left and art-style picker at the far right. On desktop and mobile, animated pixel-wave arrows beside the closed portal navigate adjacent scenes; home shows only next and the last scene only previous. The mobile hero's floating cards have more vertical space while the first stays anchored. The center D-pad transitions into the GIO mark when expanded. The case-insensitive command `expeliarmus` reveals a hero-portrait selector. Selection updates the actual Retro Neo hero and persists on that browser; existing portraits remain available. The command is a playful easter egg, not authentication. A new variation has a cooler expression and flatter cel-shaded skin.

Place the art-style picker directly after the portal's last navigation tab and animate its menu as a sliding dropdown.

Retro Neo uses a pixel-art cursor and a short GSAP-animated pixel trail for mouse users. Preserve normal text and input cursors, touch operation, and reduced-motion preferences. Add TCS Coffee to the shared featured projects with a coming-soon preview until its GIF and verified project details are available.

**Recovery correction:** the full Retro Neo design was located in the separate local `portfolio-giovani-push` checkout and restored into this workspace. Earlier statements that the scratch scene or Dynamic Portal could not be found described the wrong checkout and are superseded.

The user wants ticker treatments to vary by section, including circular text, tilted vertical text, and flying word stripes instead of repeating horizontal strips. In the hero, the ticker should be a horizontal layer below the circular portrait frame. The chatbot opens from the speech bubble by Giovani's head and identifies as VanGio, an assistant created by Gio. The exact mapping of the other ticker treatments to sections is not yet agreed.

### Portfolio chatbot

The hero's black “Let's talk” speech bubble opens VanGio, an AI assistant created by Gio, with typing, waiting, and reply states. Activating it replaces the hero copy with chat and shows a close-up of the same portrait on both desktop and mobile. The three floating cards form a vertical column to the portrait's right on mobile. Default scope is answering questions about Giovani and the portfolio. Use a server-side API key, ground answers in portfolio content, and handle missing configuration and exhausted quotas gracefully. Google Gemini offers a limited free tier; availability and limits depend on the account and may change. No API key should be committed or sent to the browser.

VanGio's personality is thoughtful, strategic, concise and kind, with occasional light, respectful sarcasm when provoked. It remains clear that VanGio is Gio's assistant and grounds factual answers in portfolio content.

### First-visit tutorial

Show the tutorial after the splash: first explain the Dynamic Portal, then identify the art-style selector. Retro Neo adds a third step explaining horizontal swipes on mobile and left/right arrow keys on desktop. Dim the page and highlight relevant controls. Record when the tour is shown in browser local storage and show it again on a subsequent visit at least 24 hours later. Support dismissal and keyboard navigation.

On mobile, hide Explore and Let's Talk in the Retro Neo hero, move the portrait higher, layer the floating cards behind it, and place the first four Dynamic Portal links on the same row as its trigger.

The scratch archive uses a visible pixel refresh animation after reaching 75% when portfolio motion is enabled, with immediate completion when it is disabled. Unlocked styles appear as buttons below the description; selecting one restores its revealed image and text. Unlocks remain available while navigating scenes during the current page session. The FAQ communicates both pixel-perfect Figma collaboration and Giovani's ability to create his own art style and design independently.

The archive previews include floating cards for Moony-logy, a smaller Cyber Viber orbit and moving square particle, and a Retro Neo image with moving ticker strips.

The skill detail window plays an obvious pixel refresh whenever a skill is selected. Each Approach page turn uses a pixel refresh and stepped page animation, with pixel art on the left matching each chapter on the right. Its chapters cover problem identification, client and user needs, translating needs into features, planning, building, performance and safety, and a final distinctive visual direction. When portfolio motion is explicitly enabled, these requested transitions run even when the operating system requests reduced motion; turning portfolio motion off disables them.

Expand the toolkit using technologies supported by the portfolio's existing project and experience records, with a concept-specific pixel icon for each selected skill. The career map includes Kolonial Koffie using details from Gio's CV, and reveals its selected description below a dotted connector from the selected node with a quick, smooth drop.

The career map also includes Gio's Institut Teknologi Bandung degree and exchanges at NYUST (Taiwan) and UPM (Malaysia). Describe ITB as a leading Indonesian university: numerical ranks vary by ranking and year.

The user wants each section to feel interactive and unique, in the context of the art-style experience. The user clarified that the scratch interaction is for the art-style archive, described as technically the “send section.” The exact meaning of “send section” and the interaction details need clarification. The rest of the earlier brainstorming could not be recovered from the checked-in notes or section code; do not treat a new interpretation as an agreed design.

Existing interaction baseline: About has draggable mobile tickers, photo controls and a map magnifier; Skills and Projects use carousels; Why Me expands comparison details; Testimonials has swipe and navigation controls; FAQ expands answers; Contact has a form and feedback modal. Hero and Experience use animation and links/content. These are observations, not a complete design specification.

### Project highlight: proposed visual hierarchy

The user wants the project window to prioritize the GIF, using more of the available screen area for the project visual, with smaller, less space-consuming text and information. Keep the project information accessible and legible. The current implementation uses a larger in-section preview and a compact expandable details panel.

The featured carousel gives the center card 64% of the carousel width on desktop and 84% on mobile. The complete GIF frame fits within its preview, and the selected project's longer details are available below in an expandable panel. The shared carousel and card retain their original behavior outside the featured section.

GIF project previews are displayed at 105% scale as requested, so their outer edges can be cropped slightly.

## Acceptance criteria for future section work

- Record each section's agreed concept and interaction, including how it relates to the art styles, before implementing it.
- Preserve the section's content and primary purpose; make interaction discoverable and usable with keyboard, touch, and pointer where applicable.
- Account for reduced motion, responsive layouts, performance, and existing functionality; verify the relevant behavior and document results.

## Open questions

- What does “send section” refer to, how should the art-style archive's scratch interaction work, and what were the previously discussed ideas for the other sections?
- Should interactions differ by selected art style, or should a section's interaction remain consistent across styles?
- Would a separate full-screen viewer be useful in addition to the enlarged in-section GIF preview?

See [implementation plan](PLAN.md), [system design](SYSTEM_DESIGN.md), and [progress](../progress.md).
