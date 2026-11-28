// Open source. Counts come from:
//   gh search prs --author sam987-dek --limit 200 --json repository,title,state,url,labels
// run on 28 Nov 2026. Re-run it and update `stats` when things change.

import type { ChapterIntro, Link } from "./types";

export const openSource: ChapterIntro = {
  id: "open-source",
  command: "git push upstream",
  title: "Open source",
  intro:
    "Open source is where I learn to read code I didn't write and get it reviewed by people who don't know me.",
};

export const stats = {
  merged: 8,
  repos: 4,
  opened: 15,
};

export const finbot = {
  title: "OWASP GenAI Security Project · finbot-ctf",
  note:
    "Working on issue #591: a defence track for capability-scoped tools, where an AI agent only gets the tools a task actually needs.",
  links: [
    { label: "Issue #591", href: "https://github.com/GenAI-Security-Project/finbot-ctf/issues/591" },
  ] as Link[],
};

