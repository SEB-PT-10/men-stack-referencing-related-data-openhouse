# Validation notes

- All 20 JavaScript files pass Node syntax checks.
- All 32 Markdown files have balanced fences and valid local links.
- Every configured lesson exists and includes a learning objective and a You Do task.
- Original configuration organization/repository metadata and course UI flags are preserved.
- 59 request/template checks passed using real Express, EJS, and Mongoose document validation. Database persistence was simulated in memory; a live MongoDB connection was not used.
- These checks cover form validation, escaped values, owner-only edits/deletes, missing and malformed listing IDs, session-derived ownership/author IDs, favourite actions, question validation, generic server errors, profile rendering, and compilation of all EJS views in both checkpoints.
- Loading-script checks passed in JSDOM: hidden state, form validation, disabling/revealing controls, pageshow reset, per-form selection, CSS parsing, and status/icon attributes.
- Live browser rendering, animation appearance, and actual browser-history caching were not verified because a browser preview was unavailable. The lesson contains manual checks for these in class.

Run the completed app against your own teaching database before delivery, using the wrap-up checklist. No credentials or database records are included in the archive.
