# Raah e Mustaqbil — Career Guidance Pakistan

Raah e Mustaqbil is a responsive career guidance website for Pakistani students and early professionals. It brings together internship discovery, scholarship guidance, a practical career roadmap, direct WhatsApp/email contact, and a searchable FAQ assistant in one editorial-style experience.

The project is a client-side React application with Tailwind CSS and Wouter routing. It is intentionally frontend-only: the contact form opens an email draft in the visitor’s email client, and internship application actions open WhatsApp.

## Requirements

Install Node.js 22 or newer and pnpm 10 or newer. You can confirm the installed versions with:

```bash
node --version
pnpm --version
```

## Local setup

Clone the repository, enter the project directory, and install the locked dependencies:

```bash
git clone https://github.com/jiaghori976-ux/roadmap-website.git
cd roadmap-website
pnpm install --frozen-lockfile
```

Start the Vite development server:

```bash
pnpm dev
```

Vite will print the local development URL. The app uses client-side routing, so use the navigation inside the site to test `/`, `/internships`, `/scholarships`, `/roadmap`, and `/contact`.

## Available commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the Vite development server. |
| `pnpm run check` | Run the TypeScript compiler without emitting files. |
| `pnpm run build` | Create the production frontend build and bundle the server compatibility entry. |
| `pnpm preview` | Preview the Vite production output locally. |
| `pnpm format` | Format the project with Prettier. |

Run the main validation commands before opening a pull request:

```bash
pnpm run check
pnpm run build
```

## Project structure

```text
client/
  index.html              Document metadata and font imports
  public/                 Small deploy-time files, including CNAME and favicon
  src/
    components/           Shared shell, assistant, route visuals, and UI primitives
    contexts/             Theme context
    pages/                Home, internships, scholarships, roadmap, contact
    App.tsx               Routes and top-level layout
    index.css             Global design tokens and editorial styling
server/                   Static-template compatibility entry
shared/                   Shared template constants
ideas.md                  Design direction and brand rules
todo.md                   Completed project task notes
```

## Contact links

WhatsApp actions use the international URL `https://wa.me/923015265110` and display the formatted number **+92 301 5265 110**. Email actions use `mailto:javeriaghauri2@gmail.com`. Update these values in `client/src/components/SiteShell.tsx`, `client/src/components/ChatWidget.tsx`, and the relevant page files if the contact details change.

The contact form is intentionally backend-free. Submitting it creates a `mailto:` URL with the visitor’s message and opens the local email application. No form data is stored by this frontend.

## GitHub Pages deployment

The repository includes `.github/workflows/deploy-pages.yml`. Every push to `main` builds the project and publishes `dist/public` through GitHub Pages.

To enable Pages in GitHub:

1. Open the repository’s **Settings → Pages**.
2. Set the source to **GitHub Actions**.
3. Push to `main` or run the workflow manually from the **Actions** tab.
4. Open the generated Pages URL from the workflow’s deployment environment.

The build uses `dist/public` because the project’s Vite configuration writes the static frontend there. The workflow does not expose environment secrets or backend credentials.

## Custom domain: `raahemustaqbil.pk`

The repository includes `client/public/CNAME` with the value `raahemustaqbil.pk`. During the Pages build, Vite copies this file into the published artifact so GitHub Pages can associate the deployment with the domain.

You must still complete the domain-side steps at your registrar or DNS provider:

| DNS record | Host/name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `jiaghori976-ux.github.io` |

After DNS is configured, return to **Settings → Pages → Custom domain**, enter `raahemustaqbil.pk`, save it, and enable **Enforce HTTPS** once GitHub finishes its DNS verification. DNS propagation can take time, depending on the registrar and record TTL. Do not create conflicting A, AAAA, or CNAME records for the same host.

## Editing content

The home page and supporting pages are in `client/src/pages/`. Shared navigation, footer, and the floating assistant live in `client/src/components/`. Keep the visual system documented in `ideas.md`: warm ivory surfaces, charcoal type, emerald route signals, Fraunces display typography, DM Sans interface copy, hairline rules, and copy that answers “what next?”.

The FAQ assistant is a local searchable knowledge base in `client/src/components/ChatWidget.tsx`. It can later be replaced or extended with Chatbase, Botpress, or a backend AI service, but any production integration should keep API keys on a server rather than exposing them in browser code.

## License and content note

This repository contains the Raah e Mustaqbil website implementation and its brand/content direction. Before publishing live opportunities or scholarship deadlines, replace the illustrative opportunity cards with verified listings and current program information.
