# System design

The Next.js App Router renders the single-page portfolio from `src/app/page.tsx`. Section components live in `src/components/sections`; shared UI and layout components live under `src/components`. Portfolio content is primarily defined in `src/lib/data.ts`. Framer Motion and CSS provide animation, with shared carousel and swipe behavior where used.

`ArtStyleProvider` exposes the selected style via React context, sets a `data-art-style` attribute on the document, and saves the selection in local storage. `src/app/art-styles.css` supplies style-specific presentation. `SplashGate` controls the splash experience. The contact form uses an external Formspree endpoint configured through an environment variable.

The tutorial starts after the splash and records its last display time in local storage, allowing it to reappear on a subsequent visit after 24 hours. The portfolio chat sends a visitor's question to a Next.js route, which supplies portfolio data to Gemini using a server-only `GEMINI_API_KEY`. The route validates message length and handles provider failures, but has no shared application-level rate limiter. Each question is currently independent, without conversation history. Provider setup and live behavior require a real key.

For future interactive section designs, document the interaction state, input methods, responsive and reduced-motion behavior, and its relationship to the art-style selector before implementation. Keep content in the existing data model when practical and avoid adding persistence or services without a defined need.

Retro Neo supplies native pixel-art cursor assets for mouse pointers, plus a bounded GSAP-animated decorative pointer trail on fine pointers when reduced motion is not requested. The trail does not capture input and is removed when the theme changes. Shared featured-project data feeds both project views; missing preview media is rendered as a coming-soon placeholder.

The Retro experience owns the list of unlocked archive styles so it survives navigation between scenes for the current page session. The scratch scene owns its current card and completion animation; selecting an unlocked entry opens the corresponding revealed view. This archive is separate from the global art-style picker and does not change the portfolio theme.

The portfolio theme provider shares the selected hero portrait between the Dynamic Portal command and Retro hero. A validated portrait identifier is stored in browser local storage; command unlock state is transient. The client-side command is an easter egg, not a security boundary.

Cosmic Sketch is a third portfolio theme managed by the existing theme provider. It renders a dedicated scrollable experience and navigation while consuming shared portfolio data; its theme choice is stored using the existing browser preference. It has its own artwork and visual styles and uses the existing server-side VanGio endpoint.

Skill selection and the Approach book maintain transient section state. Pixel and stepped page-turn effects are decorative, while semantic controls and readable live content remain available without animation.

The Retro toolkit augments shared skill entries with technologies evidenced in portfolio projects and uses local pixel patterns for their conceptual icons. The career scene selects from shared experience data and positions a decorative connector under the selected node.
