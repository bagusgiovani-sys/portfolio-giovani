# Data model and ERD

There is no application database in the current portfolio, so a database ERD is not applicable. Portfolio content is represented by typed objects and arrays in `src/lib/data.ts`, consumed by section components. The art-style selection is a local browser preference; transient interaction state lives in React components. Contact submissions go to Formspree rather than a repository-managed database.

When a feature introduces persisted entities or a database, document its entities, relationships, ownership, and migrations here and add an ERD. Do not imply that the existing content objects are database tables.

Featured project records live in `src/lib/featured-projects.ts`. Their preview image and external link are optional; a missing image displays a coming-soon placeholder. TCS Coffee's details and media are pending.

The scratch archive uses an in-memory list of unlocked style indexes during the current page session. It is not persisted as a database or browser preference.

The selected hero portrait is a local browser preference referencing a fixed list of image variants. It does not alter the files or persist to a server.

The portfolio-theme preference supports `original`, `retro`, `cosmic`, and `pixelazed`; the existing Retro Neo default is retained. Cosmic and Pixelazed currently render static waiting pages and need no additional data storage.
