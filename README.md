# React + TypeScript + Vite

## Content editing with Pages CMS

The deployed `/dashboard` redirects to the Pages CMS project for this repository:
<https://app.pagescms.org/github/vishnuchoutapellys/CMS-Primasoft>. Pages CMS is
the free hosted Git-backed editor. It edits the committed JSON files under
`src/data/content/`, commits changes to GitHub, and the existing hosting
integration can rebuild the Vite site from those commits.

Repository owner setup:

1. Sign in at <https://app.pagescms.org> with GitHub.
2. Install the Pages CMS GitHub App for the account that owns
   `vishnuchoutapellys/CMS-Primasoft`, then open that repository.
3. Review `.pages.yml` and make the first test edit. Do not enable billing.
4. In the Pages CMS project, open **Collaborators → Invite collaborator** and
   enter the client's email address. The client does not need a GitHub account;
   they must sign in using the invited email address.
5. The client edits the labeled content fields and chooses **Save**. Each save
   is a Git commit. The site's existing deployment provider should publish the
   resulting commit when its normal branch build completes.

For a hero slide, leave **Existing image URL** unchanged to keep the current
image. To replace it, choose **Replacement slide image** and upload an image;
that upload takes precedence. Remove the replacement to return to the existing
URL. Uploads are stored in `public/uploads` and served from `/uploads`.

To edit an About Us page, open **About Us & Careers pages**, expand
**Select a page**, and select **Company Profile**, **Our Mission & Vision**, or
**PRIMASOFT Culture**. Expand **Page headings and paragraphs**, then a section
to edit its H2 heading, paragraphs, and optional bullet points. Add a section
to add another heading and paragraphs; existing sections can also be reordered.

For Services, Solutions, or Industries, open the matching entry under
**Services, Solutions & Industries**. Edit its existing overview and lists,
or add **Additional page sections** with H2 headings and paragraphs. Optional
per-page highlight and role headings override the shared headings. Hub-page
introductions and other shared headings are under **Page headings &
descriptions**. Use **Home page content** and **Footer menus & pages** for their
respective content. Button and link-routing fields are hidden in the editor;
the existing buttons and routes remain unchanged. Fields containing tokens
such as `{companyName}` or `{title}` insert the current name; retain the
tokens if that information should appear. Editorial and catalog text is plain
text, not Markdown.
Text embedded inside existing images, including logos and the E-Verify graphic,
is part of the image rather than editable text. Replacing such artwork requires
an appropriate replacement image. The contact and login forms remain frontend
previews; editing their labels does not add message delivery or authentication.

This repository had no checked-in GitHub Actions or hosting configuration, so
the owner must confirm the existing external host is connected to the `main`
branch. No hosting provider was changed here.

### Preserving old local preview edits

Before deploying this migration, export any valuable old preview changes from
the browser that used the old dashboard: open browser developer tools on the
site, run
`copy(localStorage.getItem("primasoft_live_site_content_v3"))` in the Console,
and save the copied JSON privately. Compare it with the committed files under
`src/data/content/`, then apply any desired values through Pages CMS (or ask a
repository manager to merge them). The old localStorage editor is no longer a
publishing path and is not read by the deployed app.

Run the regression tests with
`node --test tests/content-rendering.test.mjs tests/hero-slider.test.mjs`.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```
