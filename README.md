# Raghad Murad Bouzia · Portfolio

My personal portfolio: who I am, the projects I've built, and a way to leave me a note.

**Live site:** [portfolio](https://raghad-murad-bouzia-portfolio.netlify.app/)

![Preview of the portfolio hero](public/og-image.jpg)

## What's inside

- **About:** a short story of how I got into software and AI, in my own words.
- **Projects:** five main projects, from DermOra AI (my graduation project, a skin lesion classifier) to a log ingestion service that sustains 19,000+ logs/sec. Each card is short, with a "View project details" panel for the full story.
- **Experience & education:** internships, my Computer Engineering degree from Birzeit University, and the Palestine Launchpad tracks.
- **Skills:** the tools I've actually used, grouped, plus how I like to work.
- **Contact:** a notebook on a desk. On phones it becomes a spiral notepad that flips up to a form, and sent notes fly out of the window toward the moon.

## Built with

React 19, TypeScript, Vite, Tailwind CSS v4 and Framer Motion. Tech logos come from Simple Icons, and the contact form sends through Web3Forms. The illustrations were AI-generated for this site.

Small things I cared about:

- Works from a 320px phone up to a 1920px screen.
- Keyboard friendly, with visible focus, a skip link, and no issues in an axe accessibility check.
- Respects "reduce motion" settings, and the intro plays only on the first visit.
- Images are WebP and load lazily.

## Contact

[LinkedIn](https://www.linkedin.com/in/raghad-murad/) · [GitHub](https://github.com/raghad-murad) · or leave me a note on the site.

---

## Development notes

### Run it

```bash
npm install
npm run dev        # opens on http://localhost:5173
```

Build for hosting:

```bash
npm run build      # output goes to dist/
npm run preview    # check the built site locally
```

### Where to edit

All personal content lives in `src/data/` — no need to touch the components for text changes.

| File | What it holds |
| --- | --- |
| `src/data/personal.ts` | name, title, intro line, emails, links, CV link, what I'm looking for |
| `src/data/about.ts` | my story (one string per paragraph), interests |
| `src/data/education.ts` | degree, university, graduation date, degree certificate link |
| `src/data/projects.ts` | the 5 main projects (first one is shown large), more projects, academic collections |
| `src/data/skills.ts` | skill groups and the "How I work" paragraph |
| `src/data/experience.ts` | timeline entries and certificate links (an empty `url` hides a link) |

To replace a drawn project cover with a real screenshot, put the image in `src/assets/projects/`,
import it in `projects.ts` and set `cover: { image: shot, imageAlt: '...' }`.

Images are in `src/assets/` (`backgrounds/`, `about/`, `projects/`, `contact/`).

### Contact form

The form posts to Web3Forms (`src/components/Contact.tsx`) and the message arrives at the email linked to the access key.
It sends from the hosted site or `npm run dev`.