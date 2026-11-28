// Events & community. This chapter is hidden while `items` is empty.
// TODO: add docs/linkedin.pdf (or type them in here): events, roles, volunteering, certifications.

import type { ChapterIntro, SmallCommit } from "./types";

export const events: ChapterIntro & { items: SmallCommit[] } = {
  id: "events",
  command: "git remote add community",
  title: "Events & community",
  intro: "Places I've shown up, helped out or learned in public.",
  items: [
    // Example:
    // { id: "meetup", title: "Volunteer, Some Meetup 2026", note: "What you did.", links: [{ label: "Post", href: "https://..." }] },
  ],
};
