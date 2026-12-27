# Astro Base

Astro Base is a starter Astro theme that's designed to be accessible, semantic, secure, progressively enhanced, and optimized by default. It's created with all kinds of projects in mind including educational, portfolio, content, or business sites that are fully operational without any JavaScript. Scripts only ever add functionality on top of an already working project.

## Getting started

The theme requires Node.js 24.8 or later. Recommended extensions when using VS Code are [Astro](https://marketplace.visualstudio.com/items?itemName=astro-build.astro-vscode), [Stylelint](https://marketplace.visualstudio.com/items?itemName=stylelint.vscode-stylelint), and [Prettier - Code formatter](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode).

To get the theme it's recommended to use the "Use this template" options from the [theme's repo page](https://github.com/Natalia-Bloom/astro-base). You can also clone it or download it as a ZIP. After you have the code, the dependencies are installed with `npm install`.

The following is a list of commands and what they do:

- `npm run dev`: runs the development server. It doesn't apply the content security policy (CSP), so scripts need testing with `build` and `preview`.
- `npm run lint:css`: runs Stylelint which checks all `.scss` files in `src`. It also checks `.astro` files for styles and fails the build if any are found.
- `npm run validate:html`: runs html-validate on the `dist` directory according to the _recommended_ and _document_ presets with several exceptions which can be found in `.htmlvalidate.json`.
- `npm run build`: runs the Stylelint check first, then `astro check` which looks for type errors. After that it builds the site and then validates the new `dist` with html-validate.
- `npm run preview`: previews the last build of the site.
- `npm run astro`: gives access to Astro's other commands.

## Setting up a new project

### Theme structure

Most configuration files are at the project root. These include:

- `.htmlvalidate.json`: it configures html-validate with the _recommended_ and _document_ presets and a few manual rules.
- `.prettierrc`: enforces single quotes and tabs instead of spaces.
- `astro.config.mjs`: the main configuration file for Astro. The most notable setting is `site` where **the placeholder address must be replaced with the proper URL for staging and the production URL on final deployment**.
- `stylelint.config.mjs`: **it is highly recommended that you don't change this file.** It's largely based on the [Sass Guidelines](https://sass-guidelin.es/) by [Kitty Giraudel](https://kittygiraudel.com/) with some modernizations and other small changes. It also enforces the [stylelint-config-recess-order](https://github.com/stormwarning/stylelint-config-recess-order), along with best practices for unit use and some rules for mobile-first styling.
- `tsconfig.json`: holds the TypeScript settings, which the editor and `astro check` use.

`public` is the directory where files that don't get processed go. These include icons, **the favicon**, and the Cloudflare Pages `_headers` file. **Content images should _not_ be placed here.**

`src` is where the bulk of the project is. Site-wide variables are defined in `consts.ts` and content collections are defined in `content.config.ts`. The rest of the directories are as follows:

- `assets`: this is where fonts and content images live.
- `components`: the space for reusable components.
- `config`: where custom build scripts are. Currently the place for the plugin which removes paragraphs wrapping images in `.mdx` files when the image is the only element contained inside.
- `content`: the place for `.mdx` files. The starter comes with an articles content collection already configured and one placeholder article for testing. Additional content collection `.mdx` files like news, guides, recipes, etc. should be placed here in their own directories.
- `helpers`: the place for helper functions.
- `layouts`: where Astro layouts are placed.
- `pages`: this is where site pages and content collection archives are placed. It also holds the files for the RSS feed (`rss.xml.ts`) and robots.txt (`robots.txt.ts`).
- `scripts`: the directory for the project's JavaScript.
- `styles`: the directory for all CSS. The structure is based on the [Sass Guidelines' 7-1 pattern](https://sass-guidelin.es/#the-7-1-pattern).

### Site variables

When you start a new project, you need to configure the variables in `consts.ts` inside `src`. That's where you'll find the site name, description, and the `lang` attribute of the page. It's also the location for registering navigations which will be reused.

### Links

All internal links must start and end with a forward slash: `/`. Otherwise, in `NAV_PRIMARY` the build will fail and elsewhere the build will pass but the link will open a 404 page in dev or preview. On Cloudflare Pages a redirect to the address with a slash will happen instead. Only links to files like `/rss.xml` don't end with a slash.

### Styles

The starter comes with two pre-configured themes - light and dark, as well as a sample design system for text and spacing. Stylesheets for print and forced colors (Windows Contrast themes) are included by default. It is recommended _not_ to edit `_prism.scss` inside `src/styles/components/` which is the file for code block styles. You can read about why in the [Prism section](#prism-and-code-blocks).

## Creating content

### Content collections

The theme comes with a predefined content collection for basic blog articles. You're free to remove it or add new ones. The steps for adding new content collections are the following:

1. Define the collection inside `src/content.config.ts`.
2. Add a new file inside `src/helpers/` similar to `src/helpers/articles.ts` since new collections will need draft filtering.
3. Create a new directory inside `src/pages/` for the collection and add its archive template named `[...page].astro` and its single page template named `[...id].astro`.
4. _(Optional)._ If the content collection has tags, you just need to adjust `tags/[tag]/[...page].astro`, `tags/index.astro`, and `Articles.astro` to include the new collection. If a new grouping system is added then it also needs a file structure like `src/pages/tags/`.
5. Create a new listing component for it inside `src/components/` similar to `src/components/Articles.astro`.
6. Add the content collection to the RSS feed inside `src/pages/rss.xml.ts`.
7. Create a new directory inside `src/content/` and name it after the collection.
8. Start writing the content using `.mdx` files in the new directory!

How to remove a content collection:

1. Delete its directory from `src/content/`.
2. Delete its helpers.
3. Delete its listing component from `src/components/` and all styles related to the collection.
4. Remove it from the RSS feed. If there's no other collection left, the empty feed will also need to be removed by:
   1. Deleting `rss.xml.ts`.
   2. Removing the `<link>` in the head and the footer link pointing to it in `src/layouts/BaseLayout.astro`.
5. Delete its files from `src/pages/` and any related grouping systems.
6. Remove the definition from `src/content.config.ts`.

### Writing articles

The article frontmatter takes 3 required fields:

1. `title`: The article's title and the `<h1>` on its single page.
2. `description`: The article's description. It's used in search engine results, on archive pages as a short excerpt, and on the header of the article's single page.
3. `pubDate`: The publication date of the article. The format is YYYY-MM-DD. An article with a future date is published immediately with no scheduling.

Always write the title and description inside quotes. Without them, some titles and descriptions stop the build, for example ones that are only a number or contain a colon.

The frontmatter can also take 3 optional fields:

- `updatedDate`: A second date for when the article was last updated.
- `draft`: If an article is set as `draft: true` it won't appear anywhere even in dev.
- `tags`: The article's tags. Written as an array of lowercase words joined by hyphens, e.g. `[web-design, security, progressive-enhancement]`.

A tag that's only a number needs quotes, like `'2026'`. Without them it's read as a number, and the build stops.

An article's file name becomes its URL. Dots disappear and a file name containing only numbers or numbers mixed with dots can error because it conflicts with the pagination URLs. An error only appears once the pagination has that number of pages so a file named `1.6` will error only when you have enough entries to fill 16 pages. This can be fixed by using hyphens instead of dots in file names.

All headings must start from level 2 (##) and keep the proper hierarchy. If an h1 (#) is used anywhere inside the body of the article or there's a skipped level, an error will tell you to fix it.

If an article has 3 or more level 2 headings a Table of Contents will appear before the article's content listing all headings that are either level 2 or level 3.

Links, fenced code blocks, and tables are mapped to custom components. The fenced code block and table components simply make them reachable by keyboard while links receive custom icons if they're external and/or open in a new tab along with hidden text for screen readers telling the user that the link is either external, it will open in a new tab, or both. Additionally, the `<Anchor>` component may be used for adding links that should open in a new tab with its `newTab` attribute. **Plain `<a>` tags should never be used in `.mdx` files as they don't map to the custom component.**

Image sources should use relative paths and are also mapped through a custom component which adjusts their `sizes` attribute for further optimization. Nothing in the build can tell a forgotten `alt` from a deliberately empty one in Markdown images. Pay attention not to forget an image's `alt` when adding it if the image is informative. An empty `alt` is allowed for decorative images.

**The custom components are not included by default.** New collections which should use them need to include them in their `[...id].astro` file.

`{` and `<` in normal text are read as code, and HTML comments give an error. Inside backticks they're safe to use.

### Pages

Project pages are added directly inside `src/pages` with `index.astro` being the Homepage. They're `.astro` files and use `src/layouts/BaseLayout.astro` which requires a title and a description. The description is the meta tag which is used in search engine results so it matters for SEO.

The custom components `<Anchor>`, `<Table>`, and `<PreformattedText>` aren't automatic in pages. They need to be imported for each page to be used. Without them tables don't get a scrolling container, code blocks don't have keyboard access in Safari, and links don't get icons and hints for screen-reader users.

When writing sections in pages the `.shell` class should be used to wrap the content of each section. The shell functions similarly to Bootstrap's container.

## Customizing

### Styles

The styles are divided into 7 distinct categories according to the aforementioned 7-1 pattern:

- `abstracts`: tools and values that produce no CSS by themselves. Breakpoints, spacing, text sizes, **theme colours**, functions, mixins. Other files load them with `@use 'abstracts' as bloom;`.
- `vendors`: third-party libraries, one file for each. A file loads the library's CSS from its npm package, with overrides for it below.
- `base`: styles for plain HTML elements, with no component classes. The reset, typography, helpers, etc. It also turns the tokens into `--bloom-*` custom properties.
- `layout`: the frame every page shares.
- `components`: reusable parts, one file per block, named after its class.
- `pages`: styles that only one page needs.
- `themes`: adjustments for how the page is shown on paper or in Windows contrast themes. They come last so they can override the rest.

All custom properties are required to use the `--bloom-` prefix.

New files must be added in the `_index.scss` files of their folders with `@use`. The only exception is abstracts which use `@forward` instead. In both cases the name of the partial goes without the underscore and the extension, e.g. `@use 'button';`.

When overriding vendor styles the build can fail because their classes might not use BEM and their custom properties will almost certainly not have the `--bloom-` prefix. The way to fix this is by adding a disable comment with a reason after `--`, **not by changing the Stylelint config**. An example: `// stylelint-disable-next-line custom-property-pattern -- Plyr's own property`. Exceptions to rules are fine but should stay rare. Examples of in-theme disable comments can be found in `src/styles/base/_helpers.scss` and `src/styles/base/_reset.scss`.

### Themes

The themes are located in `src/styles/abstracts/_tokens.scss`. They're then validated and outputted as custom properties in `src/styles/base/_root.scss`. Each theme must have the same keys as the first theme which is used as a reference. Color contrast isn't enforced so the contrast ratio of elements must be checked by hand.

The predefined light and dark themes have been checked and pass [Contrast (Minimum) (Level AA)](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html).

To add a new theme you must follow these steps:

1. Add it to `_tokens.scss`.
2. Map it in `_root.scss` and set `color-scheme` to match `light` or `dark` so browser elements like scrollbars and radio buttons are in sync.
3. Add the new theme as an option in `src/components/ThemePicker.astro`.
4. Adjust `src/scripts/theme-init.js` and `src/scripts/theme-picker.js` so the theme is included in the checks.

### Prism and code blocks

Code block themes are also stored in `src/styles/abstracts/_tokens.scss` and then validated and outputted as custom properties in `src/styles/base/_root.scss`. The predefined light and dark code themes have been checked and pass [Contrast (Minimum) (Level AA)](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html).

Because the CSP doesn't allow the inline styles of Astro's default highlighter, Shiki, the theme uses Prism to style code blocks. As such, the different Prism classes have been given proper colors using the code themes. If customization is needed, it's advised not to change these. The color tokens can be switched instead.

### Scripts

One of the core principles of the theme is progressive enhancement. The idea is that projects built with it should work without JavaScript and scripting only ever adds behavior on top. Some examples of this in the starter are:

- The dark theme is applied based on system preference and the Theme Picker is only added if scripting is enabled.
- On small screens, without JavaScript the navigation is shown. Otherwise it's collapsed and the Menu toggle appears.

Nothing is stopping you from coding projects the typical way. However, future improvements on the theme will continue in this direction.

Shared scripts go inside `src/scripts/utilities/` while component scripts are located directly inside `src/scripts/` and are loaded directly inside their corresponding components. `is:inline` scripts are blocked and if one must exist its hash must be added in the code. The example for this is `theme-init.js`, which loads a saved theme before everything else to avoid a flash. You can reference how to add additional inline scripts in `src/layouts/BaseLayout.astro`.

### Content security policy

The CSP is configured inside `astro.config.mjs` with a paired file in `public/_headers`. You can read more about it in [Astro's Configuration Reference](https://docs.astro.build/en/reference/configuration-reference/#securitycsp). Make sure to explicitly include `'self'` if configuring `scriptDirective.resources`, otherwise the site's own scripts will stop working.

`object-src`, `base-uri` and `form-action` are also in the paired file. If someone allows a form service only in `astro.config.mjs`, Cloudflare Pages and Netlify will still block it so the 3 directives need to be kept in sync.

The current configuration only allows loading things from the site itself. Adding analytics, embeds, or an image from another site will require you to explicitly allow them. If an error occurs you'll notice it in the browser console - dev and the build will pass and it won't work in preview.

### Listing size

By default, archives in the theme are configured to show 12 articles per page. This can be changed from `src/consts.ts`.

### Fonts

The theme doesn't come with any custom fonts and uses a placeholder system stack. To add a font you can use the following steps:

1. Put the files in `src/assets/fonts/`, as `.woff2`. Not in `public/`, because then they end up in the build twice.
2. Import `fontProviders` in `astro.config.mjs` and register the font inside `defineConfig({ … })`:
   ```js
   fonts: [
   	{
   		provider: fontProviders.local(),
   		name: 'My Font',
   		cssVariable: '--bloom-font-body',
   		options: {
   			variants: [
   				{ src: ['./src/assets/fonts/my-font-regular.woff2'], weight: 400, style: 'normal' },
   				{ src: ['./src/assets/fonts/my-font-bold.woff2'], weight: 700, style: 'normal' },
   			],
   		},
   	},
   ],
   ```
   There's one variant for each file. The variable has to start with `--bloom-`, or Stylelint complains.
3. Load it in `BaseLayout.astro` by importing `Font` from `astro:assets` and putting `<Font cssVariable="--bloom-font-body" />` in the `<head>`. Adding `preload` to it loads the font earlier. Use that only for the main text font.
4. Use it in `_tokens.scss`: set `$font-stack` to `var(--bloom-font-body)`. Code blocks have their own `$font-stack-mono`.

Astro does the rest. It adds a fallback font of a similar size, so the text doesn't jump, and updates the CSP by itself.

### Images

If the values for the breakpoints or the shell width and gutters are changed, the `sizes` list in `src/components/ImageSized.astro` must be changed as well to match. Otherwise, the component loses its purpose.

### Nav

The width at which the Menu toggle is hidden is chosen arbitrarily and will need to be adjusted for projects with a smaller or larger Primary navigation. Currently, `src/styles/components/_nav-primary.scss` switches it at the `medium` breakpoint which is equal to 48em (768px). Breakpoints are located in `src/styles/abstracts/_variables.scss`.

### Print and forced colors

By default the header, footer, Table of Contents, Pagination, and back links are hidden from print and the light theme is enforced. Icon, button, and focus colors are adjusted in `src/styles/themes/_forced-colors.scss`. New components must be checked in print preview and with High Contrast enabled. Real Windows contrast themes work better than browser emulation for this.

Firefox's print preview is somewhat broken visually so table borders don't always appear. Once an actual PDF is saved everything looks as it should.

## Deploying

Before deploying a project make sure the following checklist is completed:

- `site` must be changed to the real URL for the project. There's no warning so you might deploy a project with a placeholder URL if you forget to change it.
- All 3 favicons in `public` must be replaced.
- The sample `Hello World` is deleted.
- `README.md` and `AGENTS.md` must be rewritten to represent your project.
- `LICENSE` is moved because GitHub shows a `LICENSE` in the root as the project's own license but kept because the MIT license asks for the whole notice to be kept.

After everything is set you need to build with `npm run build`. Since the projects are fully static the only folder you need to upload is `dist`. The Node version matters only if the host will be building the site for you. If you'll be uploading the `dist` yourself, you don't need to worry about it. Cloudflare Pages, for example, defaults to Node 22 and lets you change it with a `NODE_VERSION` variable or a `.node-version` file.

Since the starter was made with deploying to Cloudflare Pages in mind there's a `_headers` file in `public/` which sets 2 additional security headers. This file works for both Cloudflare Pages and Netlify so the 2 headers will need to be set in another way for hosts that don't use it. It's harmless if left but does nothing on other hosts and can be deleted.

Whichever hosting is chosen the site has to be at the root of a domain or subdomain such as `example.com` or `project.pages.dev` because the theme's links and icon paths all start from `/`. At `example.com/project/` the navigation and icons break.

## Optional extras

If articles in a project have thumbnails then the `og:image` meta tag should be added alongside the other [Open Graph meta tags](https://ogp.me/). The file is recommended to be either a PNG or JPEG for the widest support and the value of the tag should be a full address. Twitter shows a large image in its cards only if the `<meta name="twitter:card" content="summary_large_image">` tag is present.

A summary feed was chosen for the starter but should you wish to include a full-content RSS feed in your project you'll need Astro's Container API which, at the time of writing this, is marked as experimental. More information is available at [Astro's RSS guide](https://docs.astro.build/en/recipes/rss/) and [Astro's Container API reference](https://docs.astro.build/en/reference/container-reference/).

## Checks and known quirks

The build stops if the light and dark themes don't have the same keys. This is true for the code themes as well and any additional themes that may be added.

Using an image from `public/` in an article stops the build, and Astro's error talks about "remote images", which is confusing.

If a collection is empty, e.g. there are no articles in `src/content/articles/`, a harmless warning `No files found matching "**/*.mdx"` is printed twice on build.

`npm install` warns that the install script of `@parcel/watcher` was blocked when using npm 12. Also harmless, and it can stay blocked.

`npm audit` currently lists a number of problems in packages used only for building, so they don't reach users. Never run `npm audit fix --force`, because it would downgrade Astro by two major versions.

## License and credits

Astro Base is under the [MIT License](LICENSE). Everyone is free to use the theme for their own projects. Reporting bugs and submitting issues is allowed and encouraged but **I don't take contributions**.

The icons used in the theme are [Phosphor Icons](https://phosphoricons.com/) and their license can be found in `public/icons/LICENSE.txt`.

The code block colors/themes are based on [Gruvbox Material by sainnhe](https://github.com/sainnhe/gruvbox-material) (MIT).

The sample photo is by [Vonecia Carswell](https://unsplash.com/photos/four-person-holding-each-others-waist-at-daytime-0aMMMUjiiEQ) on Unsplash.
