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
an appropriate replacement image.

### Contact inquiries

The contact form sends the visitor's name, email, and message through a Vercel
Function and Resend. Its recipient is the **Home page content → Contact
details → Email** value in Pages CMS, currently `info@primasoftus.com`. A CMS
change to that email also changes the recipient after the resulting deployment.
The visitor's email is used as the reply-to address. The confirmation means
Resend accepted the message; it does not guarantee delivery to the mailbox.

Before using the form, the owner must:

1. Create a Resend account on its free plan and
   [verify a domain](https://resend.com/docs/add-a-domain) they control. Do not
   enable billing. Resend's free plan currently allows 100 emails per day and
   3,000 per month; verify the [current limits](https://resend.com/pricing).
2. Create a Resend API key and, in the existing Vercel project's Production
   environment variables, set `RESEND_API_KEY` to that key and
   `CONTACT_FROM_EMAIL` to a sender on the verified domain, such as
   `website@your-verified-domain.com`. The sender and recipient may differ.
   Never commit the key or use a `VITE_` prefix. Add the variables to Preview
   separately only if preview deployments should send real emails.
3. Before enabling the public form, configure and publish an IP-based Vercel
   Firewall rate limit for `POST /api/contact` returning 429, alongside the
   existing login protection described below. Consult
   [Vercel's rate-limiting documentation](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting).
   Hobby projects have a limited number of custom rate-limit rules: if the
   login rule uses the available rule, combine both POST paths in that rule
   with an appropriate shared limit, or use another suitable protection.
   Limits are per region and cannot prevent distributed abuse or guarantee
   that the free email quota will not be exhausted.
4. Redeploy after setting the variables. Submit a test inquiry to confirm it
   arrives, and check Vercel Function logs and Resend activity if it does not.
   A failed or unconfirmed submission leaves the visitor's entries in the form.
   `npm run dev` alone does not run Vercel Functions.

No Resend or Vercel account settings are changed by this repository.

### Jobs and login

The **Job postings** sidebar in Pages CMS lets editors change the heading and
empty-list message, and add, edit, reorder, or delete postings. Enter a Job ID,
created date, location, and description, then save. The Vercel deployment
connected to `main` will rebuild from that commit.
On `/careers` the jobs table appears after the Join section for every visitor,
without signing in. Select a Job ID or **View details** to show the full posting;
the empty list shows a message instead.

**The jobs are public:** they are committed to this public repository and
included in the site's build. Do not enter private information.

The repository owner must complete these Vercel steps before login will work:

1. In the existing Vercel project, add server-only Production environment
   variables `JOBS_LOGIN_USERNAME`, `JOBS_LOGIN_PASSWORD`, and
   `JOBS_SESSION_SECRET`. Do not use the `VITE_` prefix. Choose a new, long,
   unique password rather than one previously shared in chat. Generate a
   random session secret of at least 32 bytes, for example by running
   `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64url'))"`
   privately. Never commit or share the generated values.
2. Before enabling login, configure and publish a Vercel Firewall rate-limit
   rule for `POST /api/auth`, keyed by IP, returning 429 (for example, five
   requests per ten minutes). Consult
   [Vercel's rate-limiting documentation](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting).
   Vercel tracks limits per region, so the rule is not a global brute-force
   guarantee. Use a strong password.
3. Redeploy after setting the variables. Open `/login` to sign in or sign out.
   The sign-out control appears when the site session is active. Signing out
   returns to the home page and does not sign you out of Pages CMS; use the
   Pages CMS account menu to end that separate session.
   Successful login opens `/dashboard`, which redirects to Pages CMS; Pages CMS
   requires its own sign-in and repository permissions. Viewing job postings
   does not require login. Sessions last
   eight hours; changing `JOBS_SESSION_SECRET` and redeploying invalidates
   existing sessions. `npm run dev` alone does not run Vercel Functions.

The included Vercel rewrite supports direct navigation to website routes while
excluding `/api/` requests. No external account settings were changed.
[Vercel's Hobby terms](https://vercel.com/legal/terms#hobby-plan) restrict that
free plan to personal or non-commercial use; the owner must verify the
existing plan is permitted for this business. No paid plan was enabled.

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
`node --test tests/*.test.mjs`.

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
