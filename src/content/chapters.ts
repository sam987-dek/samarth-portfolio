// Chapter headings and the smaller commits that sit on the line.
// Chapters appear on the page in the order set in src/app/page.tsx.

import type { ChapterIntro, SmallCommit, TeamProject } from "./types";

export const started: ChapterIntro & { items: SmallCommit[] } = {
  id: "started",
  command: "git init",
  title: "Where it started",
  intro:
    "My first commit was a to-do list: add a task, tick it off, hear a ding. Then came a recipe finder, a notes app, a job-cards page in React and two tiny browser games. None of them is impressive, but they taught me how a page becomes an app.",
  items: [
    {
      id: "todo",
      title: "To-Do List",
      note: "Add, tick off and delete tasks, with a sound on completion.",
      links: [{ label: "Code", href: "https://github.com/sam987-dek/To-Do-List" }],
    },
    {
      id: "recipe",
      title: "Recipe Finder",
      note: "Search recipes by ingredient using TheMealDB API.",
      links: [
        { label: "Live", href: "https://recipe-finder-alpha-two.vercel.app" },
        { label: "Code", href: "https://github.com/sam987-dek/Recipe-Finder" },
      ],
    },
    {
      id: "notes",
      title: "Notes app and Job Cards UI",
      note: "My first React components: state, two-way binding, props.",
      links: [
        { label: "Notes", href: "https://github.com/sam987-dek/Notes-App-React-" },
        { label: "Job Cards", href: "https://github.com/sam987-dek/Job-Crads-UI-React" },
      ],
    },
    {
      id: "games",
      title: "MyGame and The Last Night",
      note: "Two small games, built for fun.",
      links: [
        { label: "MyGame", href: "https://github.com/sam987-dek/MyGame" },
        { label: "The Last Night", href: "https://github.com/sam987-dek/The-Last-Night" },
      ],
    },
  ],
};

export const degrees = {
  id: "degrees",
  command: "git checkout -b iitm",
  title: "Two degrees at once",
  intro:
    "I'm doing two degrees in parallel. Scaler is where I learn to ship software; the IIT Madras online BS gives me the foundations underneath.",
  mergeNote: "Both lanes feed the same habit: learn it in class, then build something with it.",
  scaler: {
    name: "Scaler School of Technology",
    degree: "BTech, Computer Science & AI",
    meta: "2025 – 2029 · Year 2",
  },
  iitm: {
    name: "IIT Madras",
    degree: "BS in Data Science and Applications, online",
    meta: "Ongoing, alongside Scaler",
  },
};

export const fullStack: ChapterIntro = {
  id: "full-stack",
  command: "git switch -c full-stack",
  title: "Going full stack",
  intro:
    "Once the basics clicked I wanted to own the whole path: database, API, auth, payments and the UI on top. These two are where that happened.",
};

export const realPeople: ChapterIntro = {
  id: "real-people",
  command: "git commit -m \"build for real people\"",
  title: "Building for real people",
  intro:
    "Both of these come from the same itch: regular people losing time or money to messy real-world problems that software could make simpler.",
};

export const deeper: ChapterIntro & { team: TeamProject[]; events: SmallCommit[] } = {
  id: "deeper",
  command: "git log --graph",
  title: "Going deeper",
  intro:
    "Then I went below the frameworks: how an AI agent can act on real machines without anyone losing control, and how a team ships one codebase together.",
  team: [
    {
      id: "copilot",
      name: "AI Copilot with Remote Control & Execution",
      about:
        "An incubator team project for SRE and operations work. It turns plain-language requests into action plans and runs them on remote systems under human supervision, with sandboxed execution, approval modes, risk scores for commands and full action logs.",
      myPart:
        "I added the LLM planner adapter behind the team's graph contract, then planner test scripts, a graph page and a minimal sandbox check. Both PRs are merged.",
      links: [
        { label: "Code", href: "https://github.com/sam987-dek/AI-Copilot-with-Remote-Control-Execution" },
        { label: "PR #4", href: "https://github.com/TrinankurD-06/AI-Copilot/pull/4" },
        { label: "PR #5", href: "https://github.com/TrinankurD-06/AI-Copilot/pull/5" },
      ],
    },
    {
      id: "navner",
      name: "NavNER-AI",
      about:
        "A team-built AI logistics and accessibility platform for India's North Eastern Region: GIS monitoring, disruption alerts and offline-first field reporting.",
      myPart:
        "I reworked the /analytics page to the new visual theme (merged), and I have an open PR fixing the vehicle map transition and card hover states.",
      links: [
        { label: "Repo", href: "https://github.com/YASHK-arch/NavNER-AI" },
        { label: "PR #61", href: "https://github.com/YASHK-arch/NavNER-AI/pull/61" },
        { label: "PR #81", href: "https://github.com/YASHK-arch/NavNER-AI/pull/81" },
      ],
    },
    {
      id: "campusfix",
      name: "CampusFix",
      about: "Students report residence maintenance issues and staff track them until they're fixed.",
      myPart: "I have an open PR making the student dashboard responsive and more interactive.",
      links: [
        { label: "Repo", href: "https://github.com/AvuyiletheDev/CampusFix-Residence-Maintenance-System" },
        { label: "PR #30", href: "https://github.com/AvuyiletheDev/CampusFix-Residence-Maintenance-System/pull/30" },
      ],
    },
  ],
  events: [
    {
      id: "hackathons",
      title: "Hackathons",
      note: "Attended hackathons, building with small teams against the clock.",
    },
  ],
};
