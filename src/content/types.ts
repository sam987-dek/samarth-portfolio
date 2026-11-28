// Shared shapes for everything in src/content.
// Edit the data files, not this one, unless you want a new field.

/** A plain link. `href` is a full URL or a path like "/resume.pdf". */
export type Link = {
  label: string;
  href: string;
};

/** Which colour a commit node uses. "main" is the trunk; the two lanes are the degrees. */
export type Lane = "main" | "scaler" | "iitm";

/** A featured project: the five things a recruiter should see. */
export type Project = {
  id: string;
  name: string;
  /** One sentence shown before the details are opened. */
  tagline: string;
  problem: string;
  built: string;
  stack: string[];
  hardPart: string;
  live?: string;
  code?: string;
  /** Screenshot in public/, e.g. "/work/haqdaar.jpg". Projects with one get a gallery panel. */
  image?: string;
  /** Shown as a small tag, e.g. "in progress". */
  status?: string;
};

/** Team or incubator work: only describe what your own commits/PRs show. */
export type TeamProject = {
  id: string;
  name: string;
  about: string;
  myPart: string;
  links: Link[];
};

/** A small commit on the line: an early project, a hackathon, a PR. */
export type SmallCommit = {
  id: string;
  title: string;
  note?: string;
  links?: Link[];
};

/** Heading block every chapter starts with. `command` is the git-style line above the title. */
export type ChapterIntro = {
  id: string;
  command: string;
  title: string;
  intro: string;
};
