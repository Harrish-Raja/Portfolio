# Harrish Raja D — Portfolio

Personal portfolio of Harrish Raja D, AI/ML engineer. Built with **React 18 + TypeScript**, **Tailwind CSS**, **Framer Motion** and **Lucide** icons on **Vite**.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build locally
```

Requires Node 18+.

## Editing content

**All text, links and data live in one file: `src/data/profile.ts`.** You shouldn't need to touch components to update the site.

- Search the file for `EDIT:` to find every placeholder.
- A link set to `null` (project repos, live demos, paper DOI) renders as *"soon"*, never a dead link. Replace `null` with a URL and it becomes a real link.


## Contact

The closing section has a "Say hello" email button, a one-click copy of the address, and LinkedIn/GitHub links. No backend needed.

## Project structure

```
src/
  data/profile.ts        ← all content
  App.tsx                ← page composition
  sections/              ← Hero, About, Skills, Projects, Experience, Contact
  components/
    Mockups.tsx          ← code-built product visuals for each project
    layout/              ← Navbar, Footer
    ui/                  ← Title, Reveal, Icons
  hooks/useActiveSection.ts
  lib/                   ← motion presets, class helper
```

## Design system

- **Direction:** clean and friendly. Dark background, one warm readable font (Plus Jakarta Sans), gold as the only accent, gentle fade-in animations.
- **Hero:** colour portrait (`public/harrish.jpg`) beside the name, intro and two buttons.
- **Projects:** cards with code-built preview images (`src/components/Mockups.tsx`).

## Accessibility & SEO

Semantic landmarks and headings, skip link, visible focus rings, keyboard-accessible menu (Esc closes it), meta/OG tags, JSON-LD `Person` schema, `robots.txt`.

## Deploy

Live site: **https://harrish-raja.github.io/Portfolio/**

Deployment is automatic. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages (about 1–2 minutes).

One-time setup (already needed only once per repo): **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The site is built with `base: "/Portfolio/"` (see `vite.config.ts`). If you rename the repo or move to a custom domain, update `base` and the URLs in `index.html`.
