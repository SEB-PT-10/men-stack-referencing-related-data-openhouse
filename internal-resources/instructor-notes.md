# Instructor notes

## Starting point and teaching order

This rewrite is aligned with the attached completed `men-auth-template-main.zip`. It preserves the unhyphenated auth URLs, named controller exports, explicit EJS render paths, session store, and existing auth middleware.

The first three sections prepare the template. They include complete replacements for the shared head, home page, dashboard, sign-in page, and sign-up page, plus the new navbar partial. CSS is introduced in small groups while changing those views. New listing forms then reuse the same styles.

All listing routes require sign-in in this version. Owner checks still protect edit/delete GET and mutation requests. Prices use BHD and sizes use square metres consistently.

## Error-handling selection

The core section includes browser/server validation, awaited operations in try/catch, a shared error view and alert partial, preserving new/edit form data, 400/403/404/500 responses, missing-document checks, route order, and a small final error handler. The auth-message exercise also introduces 401/409 in context.

Technical errors are logged on the server. User pages contain short messages we control. Flash messages, custom Error classes, and port-conflict command recipes were omitted to keep the lesson focused.

The source template uses Express 5, which forwards rejected route-handler promises to error middleware. The new listing controllers use explicit try/catch and next(error) so students can see the flow. This does not catch failures in unrelated asynchronous callbacks or startup errors. The inherited auth callback/session behavior is not a full production-auth rewrite.

## Loading-state boundaries

The spinner runs during ordinary HTML form submission. It does not track asset downloads or promise progress, and it does not use fetch. Local saves may finish too quickly to see it; browser network throttling is the demonstration tool. No artificial server delay is shipped.

The submit event respects native validation. The pageshow reset handles browser-history restoration. The hidden attribute is preserved by the CSS. The rotating icon is decorative and reduced-motion preferences stop its animation. Disabled buttons are feedback, not a server-side duplicate-submission guarantee.

## Corrections carried through the rewrite

- Reused auth middleware rather than asking students to create it again.
- Kept POST plus method override for sign-out.
- Used the document save() method for edits and checked authorization before changing fields.
- Used session user IDs for ownership, favourites, and questions.
- Used $addToSet for duplicate-safe favourites and $pull to remove them.
- Checked for null listings and missing populated authors.
- Used the same named-controller pattern for optional questions/profile features.
- Corrected the profile lesson link and final route/export references.
- Replaced the old end-of-module styling chapter with incremental CSS.

## Configuration

The original `internal-resources/data/config.json` is retained with its original organization, repository settings, course entries, and UI flags. Only each course's lesson-navigation entries are rebuilt to match the revised sequence. The original field name required by the curriculum renderer is preserved.

## Reference applications

`completed-app` is the core endpoint. `completed-app-with-extensions` includes the three optional extensions. Each has its own README and .env.example. Neither includes real environment values, users, node_modules, or Git history.

The files in `references` are end-of-lesson checks. Students should follow the incremental instructions instead of pasting the complete CSS at the start.

## Validation

See [validation notes](./validation-notes.md) for completed checks and their limits.
