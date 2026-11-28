Build my personal portfolio website. I need it fast: work straight through,
don't stop for approvals. Use clearly marked placeholders for anything missing
and list them at the end.

# GOAL
A storytelling portfolio that shows how I became a builder: from my first
To-Do page, through two degrees at once, to full-stack apps, an AI incubator
project, hackathons and open source (GirlScript Summer of Code, finbot-ctf).
Audience: recruiters and startup founders deciding whether to interview me for a
summer 2027 software internship. They give it 30–60 seconds, so the story must
land fast and every project must be one click from a live demo or the code.

# STACK & CONSTRAINTS
- Next.js (App Router) + TypeScript + Tailwind CSS. Motion: GSAP + ScrollTrigger
  + Lenis (all free). Deploy target: Vercel free tier.
- Free tools only: no paid fonts, APIs or services. No analytics.
- All text lives in typed data files (`src/content/*.ts`), never hard-coded in
  components, so I can edit my story without touching layout.
- I'm learning TypeScript: keep types simple, comment anything clever.

# QUICK FACT CHECK (10 minutes max, then build)
- If `docs/linkedin.pdf` exists, read it and use it for events, roles,
  volunteering and certifications. If not, leave a placeholder chapter.
- Run `gh search prs --author sam987-dek --limit 200 --json repository,title,state,url,labels`
  (I'm logged in as sam987-dek). Use real counts ("N merged PRs across M repos")
  and flag any PR with a gssoc label.
- For team/forked repos, describe only what my commits show I did.
- Skip any live link that doesn't load and tell me at the end.
- No invented numbers, user counts, stars, percentages or skill bars.

# CONTENT
## Me
- Samarth Patil ("Samy"), Bengaluru. Two degrees in parallel:
  - **Scaler School of Technology** — BTech in Computer Science & AI, 2029
    batch, Year 2. Courses so far include DSA, Web Dev, React, DBMS, OS, MERN,
    Classical ML, Computer Networks; now Advanced DSA, Advanced ML and Spring Boot.
  - **IIT Madras BS (online)** — Machine Learning Foundations (done); now
    System Commands (Linux), Modern Application Development I (Flask), Java.
- Curious; likes understanding how things work — tech, products, businesses.
  Outside code: food, music, travel (a light personal touch, not a section).
- Stack: JavaScript, TypeScript (learning), React, Node.js, Express, MongoDB,
  Java, Spring Boot, SQL, Git/GitHub, LLM API integration; Python for ML; Flask.
  Currently learning: Docker, Kubernetes, TypeScript.
- Looking for: summer 2027 software engineering internships (full-stack/backend).
- GitHub https://github.com/sam987-dek ·
  LinkedIn https://www.linkedin.com/in/samarth-patil-20-12-2006-7-/
- Placeholders: email, profile photo (`public/me.jpg`), résumé (`public/resume.pdf`).
  Never show phone number or date of birth.

## Featured projects (mine)
| Project | What it is | Links |
|---|---|---|
| HaqDaar | MERN app that builds case packs to help ordinary people claim legal dues (job-exit final settlement, flight compensation). API on Render, frontend on Vercel. | https://haq-daar.vercel.app · https://github.com/sam987-dek/HaqDaar |
| TripEase | AI trip planner: personalised day-by-day itineraries with local spots, food and live weather. | https://trip-planner-3gmx.vercel.app · https://github.com/sam987-dek/Trip-Planner |
| ShopCart (MERN) | Full-stack e-commerce: JWT auth, catalog, wishlist, cart, Razorpay payments. | https://shopcart-mern.vercel.app · https://github.com/sam987-dek/ShopCart-MERN |
| MealMate | React app to find and book home cooks: recommendations, subscription plans, auth, CRUD, Tailwind. | https://meal-mate-end-term-project-tau.vercel.app · https://github.com/sam987-dek/MealMate-End-Term-Project |
| S'MART | Responsive React e-commerce: dynamic routing, Context API cart + wishlist in localStorage, multi-filter search. | https://e-commerce-website-project-2.vercel.app · https://github.com/sam987-dek/E-commerce-Website-Project-2- |
| DayTrack | Productivity app: tasks, habit streaks, finance tracking. | https://sam987-dek.github.io/DayTrack/ · https://github.com/sam987-dek/DayTrack |
| Shell in Java | POSIX-style shell built from scratch (CodeCrafters challenge). | https://github.com/sam987-dek/codecrafters-shell-java |
| Exam Management Portal | IITM MAD-1 project, Flask, in progress, private: admin/examiner/student roles, exam slots and bookings, rubric marking, admin-published results. Show "in progress", no link. | — |
| Early work | To-Do list, Recipe Finder, Notes app, Job Cards UI, small games (MyGame, The-Last-Night). "Where it started" chapter only. | GitHub |

Story thread: HaqDaar and TripEase come from the same interest — helping regular
people deal with messy real-world problems.

## Team, incubator and hackathon work (describe only my verified part)
- **AI Copilot with Remote Control & Execution** — incubator project, team. Turns
  natural-language requests into action plans and executes them on remote
  systems under human supervision: sandboxed execution, approval modes, risk
  scoring of commands, full action logs. SRE / operations domain.
  https://github.com/sam987-dek/AI-Copilot-with-Remote-Control-Execution
- **NavNER-AI** (team; upstream YASHK-arch/NavNER-AI) — AI logistics and
  accessibility platform for India's North Eastern Region: GIS monitoring,
  disruption alerts, offline-first field reporting.
- **CampusFix** (team; upstream AvuyiletheDev/CampusFix-Residence-Maintenance-System)
  — students report residence maintenance issues; staff resolve them.
- **Ment2Be** (upstream manishkumar8312/Ment2Be) — mentor-matching platform.
- **Yugaantar DevForge hackathon** (Nov 2026, 4-person team) — placeholder for
  track and outcome.
- **Scaler Classical ML competition** — participated; placeholder for result.

## Open source
- **GirlScript Summer of Code (GSSoC)** contributor — use gssoc-labelled PRs from
  the fact check; placeholder for year/certificate if not found.
- **GenAI-Security-Project / finbot-ctf** — working on issue #591
  (capability-scoped tools defence track).
- Also contributed to / forked: lingdojo/kana-dojo, sdeepika-2606/EaseMotion-css,
  RohitSalv/Innovision-Open-Source, CodeForGoodTech/C4GT.
- GitHub achievements: Pull Shark, Pair Extraordinaire. Next goal: GSoC 2027.

# STORY (chapters, in order)
1. **Hello** — who I am in one line, what I'm looking for, buttons
   "See my work" and "Download résumé".
2. **Where it started** — first pages, small React apps, tiny games. Short, honest.
3. **Two degrees at once** — Scaler (applied engineering) and IIT Madras
   (foundations) side by side, a few courses each.
4. **Going full stack** — ShopCart, MealMate, S'MART, DayTrack.
5. **Building for real people** — HaqDaar and TripEase.
6. **Going deeper** — Java shell, AI copilot, hackathons.
7. **Open source** — GSSoC, finbot-ctf and the rest, with verified PR counts.
8. **Events & community** — from the LinkedIn PDF; drop if empty.
9. **What's next** — learning Docker/K8s/TS, internship ask, contact.

Each featured project shows: the problem, what I built, the stack, one hard
part I solved, and Live / Code links.

# DESIGN
Concept: **my journey as a git history.** One vertical commit line runs down
the page. It splits into two lanes for the two-degree chapter (one per
institution), merges back, and every project, hackathon and merged PR is a
commit node on it.
- Palette: pick 4–6 colours yourself. Avoid cream + terracotta, near-black + one
  neon accent, and purple-blue SaaS gradients. Two distinct, accessible colours
  for the two degree lanes.
- Type: one characterful display font + one readable text font (Google Fonts),
  clear type scale, body lines under ~75 characters.
- Avoid template tells: ALL-CAPS labels over every heading, identical rounded
  cards with the same shadow, gradient blobs, "→" on every link, skill bars.
- Boldness in one place (the commit line); everything else quiet and clean.
- Responsive down to 360px; light and dark via prefers-color-scheme.

# MOTION
- **Signature moment:** the commit line draws itself on scroll, branches into
  two lanes and merges back; nodes light up as each chapter enters.
- Hero: one load sequence under ~1.5s.
- Everything else restrained — motion only to show a change (expanding a
  project, hovering a button). Don't fade-and-slide every section.
- `prefers-reduced-motion`: static finished line, no smooth scroll.
- Text readable with JS off.

# DONE MEANS
- `npm run build` passes with no errors or TypeScript warnings.
- Lighthouse mobile ≥ 90 on all four scores; fix what's below.
- Keyboard navigable with visible focus, alt text, WCAG AA contrast.
- Title, description, generated Open Graph image, favicon, sitemap.
- next/image and next/font. No secrets in code.
- Check the layout at 360px, 768px and 1440px before finishing.
- A short README: how to edit content, run locally, and deploy on Vercel
  (push to GitHub → import repo in Vercel). Don't deploy yourself.

At the end, give me: the list of placeholders to fill, broken links you
skipped, and what the fact check found (PR counts, GSSoC PRs).
