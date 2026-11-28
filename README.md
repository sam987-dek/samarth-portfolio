# Samarth Patil · portfolio

My story as a git history. One commit line runs down the page, branches into two lanes for my two degrees, merges back, turns sideways through the project galleries, and every project is a node on it.

Next.js (App Router) · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Lenis · plain WebGL. No paid services, no analytics.

## Edit the content

All text lives in `src/content/`. You never need to touch the components to change the story.

| File | What's in it |
|---|---|
| `site.ts` | Name, email, links, photo, résumé, stack strip, intro lines, hero text, "What's next" |
| `projects.ts` | Projects: problem, what I built, stack, hard part, links, screenshot |
| `chapters.ts` | Chapter headings, early work, the two degrees, team projects, hackathons |
| `openSource.ts` | Merged-PR count, OWASP finbot-ctf |
| `events.ts` | Events & community (the chapter stays hidden while the list is empty) |
| `types.ts` | The shapes the files above must follow |

Search the project for `TODO` to find every placeholder.

- **Photo:** `public/me.jpg`, square. Replace the file to change it.
- **Résumé:** the public copy is built from `docs/resume.html` (no phone number). Edit it, open it in Chrome, press Cmd+P, choose A4, margins None and Background graphics on, and save over `public/resume.pdf`.
- **Project screenshots:** `public/work/<id>.jpg`, 1440×900. Retake them when the apps change.
- **Chapter order:** change the order in `src/app/page.tsx`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build: must pass before you deploy
```

## Deploy on Vercel (free)

1. Push this folder to a new GitHub repo.
2. On vercel.com, choose **Add New → Project** and import the repo. The defaults are correct.
3. After the first deploy, add the environment variable `NEXT_PUBLIC_SITE_URL` with your real URL (e.g. `https://your-name.vercel.app`) and redeploy. It's used for the sitemap and share previews.

## How the motion works

| Piece | Where |
|---|---|
| First-visit intro (a typed `git log`) | `components/Intro.tsx` + `.intro` in `globals.css`. Plain CSS, plays once per tab session |
| Hero letters, line and node | CSS keyframes in `globals.css`, so they don't wait for JavaScript |
| WebGL background | `components/HeroShader.tsx`. Starts when the browser is idle and pauses off screen |
| Line drawing, node lighting, heading reveals, sideways galleries | `components/Motion.tsx`. GSAP and Lenis are loaded lazily |
| Cursor ring and magnetic buttons | `components/Interactions.tsx`. Mouse and trackpad only |
| Hover preview in "Selected work" | `components/WorkIndex.tsx` |

The rule that keeps it all in sync: the line's tip always sits 70% down the screen (70% across in the galleries), and a node lights up when the tip reaches it.

With reduced motion turned on, or with JavaScript off, there's no intro, no animation and no smooth scrolling. The line is fully drawn, every node is lit, and the galleries are plain vertical lists.
