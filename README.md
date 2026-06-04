# Subhin TM — Portfolio (React)

A premium, award-level developer portfolio rebuilt from the ground up as an
immersive, animated single-page experience.

## ✨ Highlights

- **Hero** — character-by-character name reveal, rotating role titles, interactive
  particle constellation, 3D tilt portrait, animated gradients & scroll indicator.
- **Custom animated cursor** + page-wide mouse-following glow.
- **Floating glassmorphic navbar** with active-section highlighting, magnetic
  hover & a mobile menu.
- **Command palette** (`⌘/Ctrl + K`) for instant navigation & links.
- **Scroll progress** bar, premium **preloader** sequence.
- **About** story with floating tags & contact cards.
- **Animated stat counters** (Achievements).
- **GSAP marquee** tech band.
- **Vertical timeline** Experience with a scroll-drawn progress line.
- **Skill galaxy** — filterable, glowing, floating tech spheres by category.
- **Projects** — featured spotlight with cursor-tracking light, filterable grid
  with spotlight cards, hover actions, tech badges & an in-page video lightbox.
- **Services**, **Testimonials** carousel, **Contact** form (mailto-powered),
  and a wordmark footer.
- Fully **responsive**, **accessible** (reduced-motion aware), and
  **performance-optimized** (code-split bundles).

## 🛠 Tech Stack

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · GSAP · lucide-react

## 🚀 Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # type-check + production build → dist/
npm run preview  # preview the production build
```

## 📁 Structure

```
src/
├── components/
│   ├── effects/    # AuroraBackground, ParticleField, CursorGlow, MarqueeBand
│   ├── layout/     # Navbar, Footer
│   ├── sections/   # Hero, About, Experience, Skills, Projects, …
│   └── ui/         # CustomCursor, CommandPalette, Preloader, counters…
├── data/           # All content: profile, projects, skills, experience…
├── hooks/          # Active section, scroll progress, media queries…
└── lib/            # Small utilities
```

All content (projects, skills, experience, contact details) lives in `src/data/`
— edit those files to update the site; no component changes required.

## ⌨️ Shortcuts

- `⌘ / Ctrl + K` — open the command palette
- `Esc` — close palette / modals
