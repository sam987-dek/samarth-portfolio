// Who you are, how to reach you, and the hero + closing chapter text.
// Anything starting with "TODO" is a placeholder: search the repo for "TODO" to find them all.

export const site = {
  name: "Samarth Patil",
  nickname: "Samy",
  location: "Bengaluru",

  // Used for share previews and the sitemap. On Vercel this is picked up automatically from the
  // project's production domain; set NEXT_PUBLIC_SITE_URL only if you add a custom domain.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),

  title: "Samarth Patil · Student builder",
  description:
    "Samarth Patil, a CS & AI student in Bengaluru doing two degrees at once. Full-stack apps, an AI incubator project and open source.",

  email: "samarthmpatil2006@gmail.com",

  // Square photo in public/. Set to null to show your initials instead.
  photo: "/me.jpg" as string | null,

  // Replace public/resume.pdf to update (same file name).
  resume: "/resume.pdf",

  github: "https://github.com/sam987-dek",
  linkedin: "https://www.linkedin.com/in/samarth-patil-20-12-2006-7-/",
};

/** The scrolling strip under the hero. */
export const stack = [
  "JavaScript", "TypeScript", "React", "Node.js", "Express", "MongoDB", "Java", "Spring Boot",
  "SQL", "Python", "Flask", "Git & GitHub", "LLM APIs", "Tailwind CSS",
];

/** The entry gate: a short git log, then the question. */
export const gate = {
  kicker: "Want to see the",
  word: "PORTFOLIO", // the zoom dives through its "I"
  hint: "Scroll to dive in",
  hintTouch: "Swipe to dive in",
  strips: ["Full-stack", "AI copilots", "Open source", "Two degrees", "Real people"],
}

/** Lines the gate "types", like a git log. */
export const introLog = [
  "init: a to-do list that dings",
  "branch: scaler + iitm, in parallel",
  "feat: full-stack apps with auth and payments",
  "feat: HaqDaar and TripEase, for real people",
  "push: open source, 8 merged PRs",
];

export const hero = {
  command: "git commit -m \"hello\"",
  greeting: "Hi, I'm",
  aka: "Most people call me Samy.",
  lead:
    "I study computer science and AI at two places at once, and I build full-stack apps for problems regular people actually run into.",
  now: "Right now: building an AI copilot that runs real commands on remote machines, with a human one click away from stopping it.",
  primaryCta: "See my work",
  secondaryCta: "Download résumé",
};

export const next = {
  id: "next",
  command: "git checkout -b next",
  title: "What's next",
  intro:
    "I like knowing how things work underneath, whether that's a payment flow, an AI agent or the business behind a product. Next I want to see how real teams ship and run software.",
  learning: ["Docker", "AWS", "React Native", "AI agents & RAG"],
  ask:
    "Building something interesting, or want to talk about something I've built? I reply fastest on email.",
  // A light personal touch, on purpose not its own section.
  offline: "Away from the keyboard: good food, music, and planning the next trip.",
};
