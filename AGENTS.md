# Instructions for AI coding agents

Astro Base is a static starter theme for Astro. Its five priorities are accessibility, semantic HTML, security, performance, and progressive enhancement. Read `README.md` first: it explains the project structure, content collections, themes, and deployment.

If you're working on a project built from this theme, that project's own instructions come before these.

## Commands

- `npm run build` runs every check: Stylelint, `astro check`, the build, and html-validate. Run it before you call a task finished, and fix errors instead of turning rules off.
- `npm run preview` serves the last build, so build first.
- `npx astro dev --background` starts the development server. Manage it with `npx astro dev status`, `logs`, and `stop`.
- The development server doesn't apply the content security policy (CSP). Test scripts with a build and a preview.
- Never run `npm audit fix --force`. It downgrades Astro.

## Working principles

- Keep it simple. Add a component, prop, or dependency only when the task needs it.
- Use what HTML already offers before writing JavaScript. Don't add custom elements, web component libraries, or UI frameworks.
- The site is static. Don't add an adapter or server code unless asked.

## HTML and accessibility

- Choose elements by meaning. Each page has one `<h1>`, and heading levels are never skipped.
- Everything must work with a keyboard and a screen reader, at 320 px wide, and with text at 200%.
- Text needs a contrast of at least 4.5:1 in every theme. Nothing checks this automatically.
- Buttons, menu and pagination links, and form controls are at least 44 px high.
- Prefer native semantics to ARIA. Real information belongs in the HTML, never only in CSS-generated content.
- Never remove focus outlines.

## Styles

- All styles go in `src/styles/`. `.astro` files have no `<style>` blocks and no `style` attributes.
- Partials that need tokens, functions, or mixins load them with `@use 'abstracts' as bloom;`. Add new partials to the `_index.scss` of their directory.
- Class names follow BEM in lowercase, and custom properties start with `--bloom-`.
- Use the tokens for colors, spacing, and text sizes instead of new values. The light and dark themes in `_tokens.scss` must have the same keys.
- Write mobile-first with `bloom.breakpoint-up()`, and use logical properties only (`margin-inline`, not `margin-left`).
- Use the `transition`, `animate`, and `motion` mixins for anything that moves, and `on-event` for hover, focus, and active states.
- Check new components in print and in forced colors (`src/styles/themes/`).
- Don't edit `stylelint.config.mjs` to make an error go away. Every disable comment needs a reason.

## Scripts

- Pages must be complete and usable without JavaScript. Scripts only add behavior. A control that needs JavaScript starts `hidden`, and its script reveals it as the last step.
- Browser code is plain JavaScript in `src/scripts/`, one file per component, loaded by that component with `<script src="…">`. Build-time code is TypeScript.
- Scripts find elements through `data-js-*` attributes. These are never used for styling, and classes are never used for scripting.
- Write named functions as `function` declarations.

## Security

- Keep the CSP in `astro.config.mjs` strict. If the task needs something from another site, such as analytics or an embed, allow only that site. Never add `'unsafe-inline'` or `'unsafe-eval'`. Inline event handlers such as `onclick` are blocked.
- Use processed scripts, which Astro turns into files. `is:inline` scripts are blocked unless their hash is added, as `src/layouts/BaseLayout.astro` does for `theme-init.js`.
- `object-src`, `base-uri`, and `form-action` are set in both `astro.config.mjs` and `public/_headers`. Change them together.
- Host images and fonts in the project, not on other servers.

## Astro and content

- Internal links end with a slash (`/articles/`).
- Whitespace that contains a line break is removed, so write `{' '}` where a space next to an element has to stay.
- Import the theme's own components without braces. Astro's `Image` and `Font` need braces and come from `astro:assets`. Import `z` from `astro/zod`.
- In articles, write links in Markdown or with `<Anchor>`, never as `<a>`. Headings start at `##`.
- Content images go in `src/assets/images/`, with alt text that describes them, or an empty `alt` if they're decorative.
- Use `getPublishedArticles()` instead of `getCollection('articles')`, so drafts stay hidden.

## Contributions

This repository doesn't accept contributions. Don't open pull requests against Astro Base. Bug reports are welcome as issues.

## Astro documentation

- [Routing](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
