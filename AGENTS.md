# AGENTS.md

This file contains repository-specific instructions for AI coding agents. It applies to the entire repository.

## Project overview

CV Studio is a client-only CV builder built with Vue 3. Users select a template, edit CV data, customize layout and header spacing, persist one document in LocalStorage, and save the A4 preview through the browser print dialog.

The application has no backend, authentication, database, rich-text editor, PDF generation service, or third-party drag-and-drop library.

## Stack

- Vue 3 with `<script setup>` and Composition API
- Vite
- Vue Router
- Pinia setup store
- Scoped CSS plus global CSS Print rules
- Native HTML Drag and Drop
- LocalStorage

Required Node.js version: `^22.18.0` or `>=24.12.0`.

## Important files

- `src/stores/cv.js`: default CV data, schema normalization, actions, template presets, and LocalStorage persistence.
- `src/components/cv/CvPreview.vue`: A4 page, header rendering, template-level layout, and print preview.
- `src/components/cv/CvSection.vue`: rendering and template-specific styling for CV sections.
- `src/components/AppLeftBar.vue`: content forms and avatar upload/reset behavior.
- `src/components/AppRightBar.vue`: theme, header, layout, alignment, visibility, and ordering controls.
- `src/components/AppHeader.vue`: editor toolbar, reset, preview mode, and `window.print()` entry point.
- `src/layout/DefaultLayout.vue`: three-panel editor and print layout.
- `src/pages/TemplatesPage.vue`: template catalog and selection flow.
- `src/assets/styles/main.css`: global tokens and global `@page`/print rules.
- `scripts/verify-cv-header.mjs`: legacy data migration and SSR header smoke test.

## Routes

- `/`: landing page
- `/templates`: template catalog
- `/editor/:id`: editor, where `id` is normally `modern`, `minimal`, `elegant`, or `faang`

Template selection must apply the Pinia preset before navigation:

```js
store.applyTemplate(templateId)
router.push({ name: 'editor', params: { id: templateId } })
```

Do not create malformed nested `router.push()` strings or send every template to `/editor/default`.

## Template contracts

Preserve the following visual distinctions unless the user explicitly requests a redesign:

### Modern Blue

- Two-column body
- Sidebar on the left
- Full-width colored header
- Avatar is supported

### Clean Minimal

- Colored header with avatar
- A three-column information band for Skills, Education, and Certifications
- Full-width main content below the information band

### Elegant Violet

- Two-column body
- Sidebar on the right
- Inset rounded header
- Serif typography and elegant section/timeline accents

### FAANG Professional

- One-column ATS-oriented layout
- White header with dark divider
- No avatar in the preview
- Hide avatar upload, delete, and visibility controls
- Header background is fixed to white; hide its color control
- Compact Arial typography and restrained section styling

When switching away from FAANG, the avatar visibility setting may be restored. Do not delete an existing avatar merely because FAANG does not display it.

## A4 and header invariants

- `.cv-page` must remain `210mm` wide with a minimum height of `297mm`.
- Header width is automatic and follows the A4 page; do not add a user-editable width control.
- Header height, four margins, and four paddings are stored as numeric millimeter values in `cv.theme`.
- `.cv-header` receives these values through CSS custom properties.
- Avatar columns use `max-content`.
- Contact columns use bounded `fit-content`.
- Identity receives the remaining width to reduce unwanted name wrapping.
- Header block ordering must continue to work when blocks are dragged or the avatar is hidden.

## State and migration rules

The LocalStorage key is:

```text
web-create-cv:document
```

`normalizeCv()` must keep old saved documents usable. When adding a new persisted field:

1. Add a sensible value to `createDefaultCv()`.
2. Ensure nested data is merged safely in `normalizeCv()`.
3. Do not overwrite valid user values during migration.
4. Verify the legacy SSR test still passes.

The CV JSON in Pinia is the source of truth. Do not persist rendered HTML.

## Scoped CSS safety

Keep template-specific section styles local to `CvSection.vue` by adding modifier classes such as:

```text
cv-section--minimal
cv-section--elegant
cv-section--faang
```

Do not use a selector shaped like `:global(.cv-page--elegant) h2` inside scoped CSS. Vue may compile only the global portion and accidentally apply child declarations directly to `.cv-page--elegant`. This previously caused the entire A4 page to receive `position: absolute`, a tiny width, and a tiny height.

After changing scoped selectors, inspect the built CSS or perform a real browser check when the change can affect page geometry.

## Avatar behavior

- File input values are DOM state and are not cleared by changing `avatarUrl` alone.
- The delete action must clear both `store.cv.profile.avatarUrl` and `avatarInput.value`.
- FAANG hides avatar controls but retains uploaded avatar data for other templates.

## PDF behavior

PDF export intentionally uses the browser print dialog:

```js
function downloadPdf() {
  window.print()
}
```

Call this function from the template. Do not call `window.print()` through `_ctx.window` in a Vue template expression.

Keep `@page` global in `src/assets/styles/main.css`. Print mode must hide editor chrome, preserve A4 dimensions, remove preview shadows, and allow background colors to print.

## Code style

- UTF-8, LF, final newline
- Two-space indentation
- Single quotes
- No semicolons
- Prettier print width: 100
- Prefer plain JavaScript; do not introduce TypeScript into existing components without a broader request.
- Reuse the current Pinia and component patterns.
- Avoid new dependencies when native Vue, browser, or CSS features are sufficient.
- Keep Vietnamese UI copy consistent with the existing interface.

## Working tree safety

The repository may already contain user changes. Preserve unrelated modifications, especially in files already marked modified. Do not reset, revert, or rewrite unrelated work.

Use focused edits and review `git diff --check` before handoff.

## Verification

For normal code changes, run the relevant subset and preferably all of:

```bash
npm run build
npm run test:cv-header
npx eslint <changed-js-or-vue-files>
npx prettier --check <changed-files>
git diff --check
```

On Windows environments where PowerShell blocks `npm.ps1`, use `npm.cmd` and `npx.cmd` without changing the machine execution policy.

For layout or template work, also verify in a real browser at a desktop viewport and check that:

- The A4 page is centered and not clipped.
- The header is visible and correctly sized.
- Sidebars and information bands appear in the intended location.
- FAANG contains no avatar or avatar gap.
- Print preview contains only the CV.

## Documentation

Update `README.md` when routes, commands, dependencies, supported templates, export behavior, or user-facing capabilities change.
