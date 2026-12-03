# Data model and ERD

There is no application database in the current portfolio, so a database ERD is not applicable. Portfolio content is represented by typed objects and arrays in `src/lib/data.ts`, consumed by section components. The art-style selection is a local browser preference; transient interaction state lives in React components. Contact submissions go to Formspree rather than a repository-managed database.

When a feature introduces persisted entities or a database, document its entities, relationships, ownership, and migrations here and add an ERD. Do not imply that the existing content objects are database tables.
