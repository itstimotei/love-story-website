<h1 align="center">💌 WeddingStudio</h1>

<p align="center">A little corner of the web for your love story, your wedding day, and the people you want there.</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?logo=react&amp;logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&amp;logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&amp;logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Supabase-163F30?logo=supabase&amp;logoColor=3FCF8E" alt="Supabase" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-C46D82" alt="MIT License" /></a>
  <a href="https://github.com/itstimotei/love-story-website/commits/main/"><img src="https://img.shields.io/github/last-commit/itstimotei/love-story-website/main?color=A85D73" alt="Latest commit on main" /></a>
  <a href="https://github.com/itstimotei/love-story-website/stargazers"><img src="https://img.shields.io/github/stars/itstimotei/love-story-website?style=flat&amp;color=D29B39" alt="GitHub stars" /></a>
</p>

## Preview

<p align="center">
  <img src="public/placeholder.svg" width="160" alt="An envelope illustration reserved for the WeddingStudio preview" />
</p>

Add a [screenshot](docs/preview.png) or [walkthrough GIF](docs/preview.gif) to `docs/` and swap the envelope above for your preview. [Preview notes](docs/README.md)

## About

WeddingStudio helps couples turn the details of their wedding into a digital invitation they can share with family and friends. The Romanian-language editor brings photos, heartfelt words, and the day's plans together in one place. Guests can RSVP from the invitation link, and organizers can keep track of who’s coming.

## Features

- 💍 **Make it yours.** Start with a section-based invitation or choose a built-in Studio design.
- 🎨 **Design visually.** Arrange elements across multiple screens and preview the canvas in mobile or desktop mode.
- 📷 **Share the details.** Add a photo gallery, ceremony and reception locations, a timeline, and a dress code.
- 🔗 **Send one link.** Share an invitation that guests can open and respond to without an account.
- 💌 **Keep track of RSVPs.** Sign in to view attendance and guest counts, filter responses, and export a CSV.
- 📋 **Set up a Sheets endpoint.** Save and test a Google Apps Script URL. RSVP submissions are stored in Supabase.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, React Router |
| Styling and motion | Tailwind CSS, Framer Motion, Lucide icons |
| Data and authentication | TanStack Query, Supabase Auth, PostgreSQL with row-level security |
| Checks | ESLint, Vitest, Playwright, GitHub Actions |

## Live demo

[Open the demo (URL placeholder)](https://example.com/)

### Deploy the frontend

Build with `npm run build` and deploy `dist/`, including `third-party-licenses.md`. Supply the two Vite variables at build time, apply the Supabase migrations, and configure the deployed URL in Supabase Auth. For direct links and refreshes on `/invite/:slug` and `/admin`, use a host that can serve `index.html` for client-side routes.

For an existing deployment, release the Supabase migrations and frontend together. The public invitation route needs the `get_public_invitation` database function. If you previously stored a Sheets URL in an invitation, rotate that URL and save the replacement in the RSVP settings.

### GitHub Pages

The Vite build produces static frontend files. Supabase still handles sign-in and RSVPs.

1. Open **Settings → Pages → Build and deployment** on GitHub and select **GitHub Actions** as the source.
2. Add a Pages deployment workflow that runs `npm ci` and `npm run build` with the Supabase variables, then publishes `dist/`. The current workflow runs quality checks.
3. For a project site at `/love-story-website/`, configure Vite's base, React Router's basename, and root-relative asset URLs for that prefix. GitHub Pages also needs an SPA fallback workaround for direct invitation links and reloads. [Vite deployment guide](https://vite.dev/guide/static-deploy#github-pages) · [GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Getting started

Use Git, npm, and Node.js 24 LTS or Node.js 22.12+ within the 22.x series.

```sh
git clone https://github.com/itstimotei/love-story-website.git
cd love-story-website
npm ci
cp .env.example .env
```

With the Supabase CLI and Docker, run `supabase start` and `supabase migration up`, then get the local URL and key with `supabase status`. For a hosted development project, run `supabase login`, `supabase link --project-ref YOUR_PROJECT_REF`, and `supabase db push`. Enable email authentication and configure the permitted site and redirect URLs for your frontend.

Fill in `.env` with these browser-visible values.

| Variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase API URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key or legacy `anon` key |

Keep service-role keys, database passwords, and guest data out of the repo.

```sh
npm run dev
```

Open [localhost:8080](http://localhost:8080), create an organizer account, and choose **Invitațiile mele** or **Template-uri**. Confirm your email first if your Supabase project requires it.

## Project structure

```text
.
├── docs/                      # README preview media
├── public/                    # Static assets, including the image placeholder
├── src/
│   ├── pages/                 # Landing, public invitation, and organizer routes
│   ├── components/admin/      # Section and theme editors
│   ├── components/studio/     # Studio canvas, controls, and renderer
│   ├── integrations/supabase/ # Client configuration and database types
│   ├── types/                 # Invitation defaults and built-in designs
│   └── index.css              # Global colors and typography
├── supabase/                  # Database migrations and access tests
├── e2e/                       # Playwright browser tests
└── .github/workflows/         # CI checks
```

## Customization

For a single event, use the organizer dashboard. In the section editor, **Setări** holds the couple's names and wedding date. **Secțiuni** holds the welcome text, photo URLs, schedule, and venues. **Temă** controls the invitation's colors and fonts. In Studio, select an element and edit its values in **Proprietăți**.

To change what a fresh installation starts with, edit these files in your fork.

| To change | Where to edit |
| --- | --- |
| Default names, dates, invitation wording, and photo URLs | [`src/types/invitation.ts`](src/types/invitation.ts) · `DEFAULT_INVITATION_CONTENT` and `DEFAULT_SECTIONS` |
| Built-in Studio designs, sample imagery, and countdown dates | [`src/types/builtInTemplates.ts`](src/types/builtInTemplates.ts) |
| Studio element defaults and starter theme | [`src/types/studio.ts`](src/types/studio.ts) |
| Landing page copy and site metadata | [`src/pages/LandingPage.tsx`](src/pages/LandingPage.tsx) and [`index.html`](index.html) |
| Global styling and bundled placeholder | [`src/index.css`](src/index.css) and [`public/placeholder.svg`](public/placeholder.svg) |

Changes to defaults apply to new invitations. Edit saved invitations in the dashboard. Use image URLs you’re comfortable sharing with anyone who opens the invite.

## Contributing

Issues and pull requests are welcome. Read the [contribution guide](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md). Report vulnerabilities through the private process in [SECURITY.md](SECURITY.md).

Run the frontend checks before submitting changes.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm audit
npx playwright install chromium
npm run test:e2e
```

Browser tests use synthetic data. CI also checks permissions in a temporary PostgreSQL database.

## License

The project's code and bundled placeholder are available under the [MIT License](LICENSE). Third-party dependencies and fonts keep their own licenses. The production build includes bundled dependency notices.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/itstimotei">itstimotei</a><br />
  If you like it, leave a ⭐
</p>
