# Portfolio interaction plan

## Recovery priority

The full Retro Neo design was recovered from `D:/Exoduseus/Skopos/portfolio-giovani-push` at `68cc457`. The tutorial and chatbot have been connected to the restored design; scratch completion, mobile layout, project player, ticker variations, and default theme changes are implemented. The production build and live Gemini response pass. The user will perform visual checks and provide feedback.

## Current objective

Retro navigation and mobile hero refinement: sync animated previous/next portal arrows to the current scene, hide unavailable directions at the endpoints, increase the mobile card gaps without moving the first card, and validate navigation and styling.

Correct the coming-soon art directions: Cosmic Sketch needs expressive paint splashes, visible sketchwork and cel shading; Pixelazed needs HD-2D like Octopath Traveler, with 2D pixel elements in a richly lit dimensional environment including trees. Generate original illustrations, integrate them into responsive pages without neo-brutalist box shadows, retain theme switching, and validate.

Revamp the Cosmic Sketch and Pixelazed coming-soon pages into distinct responsive experiences. Cosmic uses expressive splash-art and sketchbook space imagery; Pixelazed uses a 2D pixel-game setting with dimensional objects. Keep the style picker usable, preserve the coming-soon message, verify layout and build, and commit the completed updates.

Replace the Cosmic Sketch experience with a responsive work-in-progress landing page and add Pixelazed (2D / 3D) as a second selectable, persistent coming-soon style. Keep a working style selector on both placeholders, preserve existing portfolio styles, then validate the build and theme switching.

1. Add Cosmic Sketch as a third saved theme, preserving existing theme selection and defaults.
2. Create a separate galaxy/splash-art character asset and bespoke responsive page with distinct interactive sections and existing portfolio content.
3. Connect navigation, theme switching, project details, career, FAQ, contact, and VanGio; support reduced motion and keyboard use.
4. Run build and targeted lint; user will visually review.

Use existing project and career records to expand the Retro toolkit, add a pixel icon for each skill, and make career descriptions drop from the selected node with an animated dotted connector. Populate Kolonial Koffie using Gio's CV and refine the drop for responsiveness.

Fix the requested skill and Approach pixel transitions, including when portfolio motion is enabled on a device with reduced-motion settings; revise the introduction to explain Gio's approach to solving problems through products, and verify the implementation.

Place the open hero chat over the collapsed hero copy on desktop and mobile; add a three-square animated waiting indicator, respecting reduced motion, and verify the build.

Strengthen the skill pixel refresh on every selection; expand the Approach book into seven chapters, each with matching animated pixel artwork; preserve keyboard controls and reduced-motion support, then verify the build.

Add a pixel refresh to each skill detail load; rebuild Approach as an accessible, responsive four-chapter book with stepped page-turn animation and reduced-motion support; run production and lint checks.

Secret portrait selector: create the cooler, cel-shaded portrait as a separate asset; add a case-insensitive command and accessible selection control to the expanded portal; share and persist the selection for the hero; verify the build and responsive behavior in code.

Create a separate relaxed portrait variation, hide the hero caption on mobile, remove vertical scene-swipe navigation while retaining horizontal swipes and normal scrolling, then verify the build.

Hero chat refinement: anchor the smaller bubble beside the portrait on desktop and mobile, animate its dimensions with the portal's easing, and constrain the pixel refresh to the portrait crop. Verify build and keyboard/chat behavior in code; user reviews visuals.

1. Add the TCS Coffee entry to shared project data, with a clearly labeled coming-soon visual in both project presentations.
2. Add a Retro Neo pixel cursor and bounded mouse trail, with native input cursors and reduced-motion support.
3. Run a production build and targeted checks; user reviews the visuals.

Develop a distinctive interactive experience for each section, informed by the existing art-style direction. The earlier section-by-section brainstorm is not present in the checked-in documentation; its specifics remain open.

## Scratch reveal and FAQ

1. Keep unlocked styles in the Retro experience while scenes mount and unmount.
2. Show selectable unlocked styles beneath the description; select an unlocked style without restarting the scratch card.
3. Make 75% completion visibly refresh the whole card with pixel blocks before revealing it, with an instant reduced-motion path.
4. Check scratch completion, switching and scene re-entry, and run the build.
5. Refine the three archive previews: reposition Cyber Viber's orbit, enlarge Retro Neo and animate its tickers, and add Moony-logy floating cards.
6. Further shrink the Cyber Viber circle and add a drifting square; reduce Retro Neo's image zoom and correct the ticker track's vertical writing-mode layout.

1. Update the FAQ to describe collaboration from Figma and independent art-style design.
2. Locate the missing scratch archive implementation, then replace the abrupt 75%-to-complete jump with a pixel refresh transition, respecting reduced motion and input methods.
3. Verify the threshold, completion, reset and accessibility behavior in the actual scratch window.

## First-visit tutorial

1. Identify both controls and their visibility at desktop and mobile sizes. The user confirmed the current top navbar is the Dynamic Portal.
2. Present two steps after the splash for first-time visitors, with a dimmed backdrop, highlighted controls, and responsive dotted connectors.
3. Provide keyboard-accessible next, back, and skip/close controls; save completion locally and support unavailable storage and reduced motion.
4. Verify timing, target placement, interactions, dismissal and repeat visits at mobile and desktop sizes.

## Portfolio chatbot

1. Add a compact, accessible chat UI grounded in portfolio content and a server-only Gemini API route.
2. Configure the key through a private environment variable; limit input size and handle missing configuration, quota exhaustion and provider errors.
3. Check UI and API behavior, including missing-key and free-tier quota failures. Provider credentials and quota availability must be supplied by the owner for live AI responses.
4. Evolve the same hero bubble into the desktop/mobile chat interaction, using the existing portrait for a close-up and the pixel transition, with mobile cards stacked on the right. Verify navigation and reduced-motion behavior.

## Section ticker direction

1. Make the hero ticker horizontal below the portrait frame.
2. Develop varied circular, tilted vertical, and flying-stripe ticker treatments across sections, preserving readability and respecting reduced motion.
3. Verify placement, clipping and performance on mobile and desktop.

## Steps

1. Clarify the art-style archive's scratch interaction and the “send section” reference, then capture ideas and decisions as they arise in the PRD and progress log.
2. Review each section's current behavior and propose an interaction appropriate to its content; record agreed concepts, alternatives, and open questions.
3. Define shared behavior across art styles, input methods, accessibility, motion preferences, responsive sizes, and acceptance criteria.
4. Implement the agreed concepts in manageable section-by-section increments, updating the design and plan as decisions change.
5. Validate interactions and regressions on relevant desktop and mobile viewports, keyboard and touch where applicable, and reduced motion. Record results and remaining issues in `progress.md`.

## Project highlight direction (brainstorm)

1. Enlarge the in-section GIF preview and preserve its complete frame.
2. Make supporting information compact and place longer details in an expandable panel.
3. Scope the layout changes to featured projects while preserving other carousel uses.
4. Check project navigation, links, GIF presentation, readable details, responsive layouts, keyboard access, and reduced motion; consider a separate fullscreen viewer if requested.

Steps 1–3 are implemented; see `progress.md` for validation.
