# System design

The Next.js App Router renders the single-page portfolio from `src/app/page.tsx`. Section components live in `src/components/sections`; shared UI and layout components live under `src/components`. Portfolio content is primarily defined in `src/lib/data.ts`. Framer Motion and CSS provide animation, with shared carousel and swipe behavior where used.

`ArtStyleProvider` exposes the selected style via React context, sets a `data-art-style` attribute on the document, and saves the selection in local storage. `src/app/art-styles.css` supplies style-specific presentation. `SplashGate` controls the splash experience. The contact form uses an external Formspree endpoint configured through an environment variable.

For future interactive section designs, document the interaction state, input methods, responsive and reduced-motion behavior, and its relationship to the art-style selector before implementation. Keep content in the existing data model when practical and avoid adding persistence or services without a defined need.
