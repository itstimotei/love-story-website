# WeddingStudio

WeddingStudio is a self-hostable web app for creating digital wedding invitations and collecting RSVPs. The interface is in Romanian. Organizers manage invitations through an authenticated dashboard and guests respond from a shareable link.

## Features

- Edit a section-based invitation or start from a built-in Studio design.
- Build multi-screen invitations in a visual editor with mobile and desktop canvas previews.
- Publish a shareable link and accept RSVPs without requiring a guest account.
- Review attendance and guest counts, filter responses, and export CSV from the owner dashboard.
- Configure and test a Google Apps Script URL for an optional spreadsheet setup. Guest responses are saved in Supabase. Automatic spreadsheet forwarding is currently unavailable.

The frontend uses React, TypeScript, Vite, Tailwind CSS, React Router and TanStack Query. Supabase provides email authentication, PostgreSQL and row-level access policies.

## Local setup

You need Git, npm and Node.js 24 LTS (Node.js 22.12 or later within the 22.x series also works).

```sh
git clone https://github.com/itstimotei/love-story-website.git
cd love-story-website
npm ci
cp .env.example .env
```

Create a development Supabase project or start a local one with the Supabase CLI and Docker.

- **Local Supabase** — Run `supabase start` from the repository root. Read the API URL and publishable key from `supabase status`. Apply or reapply migrations to the local stack with `supabase migration up`.
- **Hosted development project** — Run `supabase login`, `supabase link --project-ref YOUR_PROJECT_REF` and `supabase db push`. Enable email authentication and set the permitted site and redirect URLs for your frontend in the Authentication settings.

| Variable | Value |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project API URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key or legacy `anon` key |

Vite includes both values in browser builds. Keep service-role keys, database passwords, real wedding media and guest exports outside the repository. Place credentials in your local `.env` and keep test data synthetic.

```sh
npm run dev
```

Open `http://localhost:8080`, create an organizer account, and use **Invitațiile mele** or **Template-uri** to get started. For hosted projects with email confirmation enabled, confirm the account before signing in.

## Build and deploy

```sh
npm run build
npm run preview
```

Deploy `dist/` to a static host, including the generated `third-party-licenses.md`. Set the two Vite variables in the build environment and configure SPA fallback to `index.html` so direct visits and reloads work on routes such as `/invite/:slug`. Configure your Supabase Auth site URL for the deployed domain.

Deploy the SQL migrations and frontend together. The public route in this version calls `get_public_invitation`, which is introduced in the migration that makes direct invitation reads owner-only. Existing links keep their slugs. If an earlier deployment stored a Sheets URL in an invitation, create a fresh Apps Script deployment URL and save it from the RSVP settings screen. Old URLs may have been readable before migration.

Anyone who receives an invitation link can see that invitation. Store only event details you want guests to see. Access to responses, saved templates and Sheets settings is enforced at the database layer for the invitation owner.

## Verify changes

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm audit
npx playwright install chromium
npm run test:e2e
```

Playwright runs guest, authentication and editor flows with synthetic fixtures on desktop, tablet and mobile viewports. It does not need a Supabase instance. CI also applies the SQL migrations to temporary PostgreSQL and checks the guest and owner permissions. The SQL test fixture is for an empty test database and must never be run against a live Supabase project.

## Project layout

| Path | Purpose |
| --- | --- |
| `src/pages` | Landing page, auth, public invitations and management routes |
| `src/components/admin` and `src/components/studio` | Invitation editors, canvas and template renderer |
| `src/integrations/supabase` | Browser client and database types |
| `supabase/migrations` | Database schema and access policies |
| `src/test`, `e2e`, `supabase/tests` | Unit, browser and database checks |

## Contributing and license

Read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) before opening a pull request. Report vulnerabilities through the private process in [SECURITY.md](SECURITY.md).

Project code and the bundled placeholder are available under the [MIT License](LICENSE). Dependencies keep their own licenses, including the ISC and MIT notices in Lucide. The browser requests fonts from Google Fonts. Those fonts have their own licenses, and the repository does not bundle font files.
