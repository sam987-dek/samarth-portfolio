import Chapter from "@/components/Chapter";
import Commit from "@/components/Commit";
import DegreeLanes from "@/components/DegreeLanes";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Interactions from "@/components/Interactions";
import Gate from "@/components/Gate";
import Marquee from "@/components/Marquee";
import Motion from "@/components/Motion";
import SmallCommits from "@/components/SmallCommits";
import WorkIndex from "@/components/WorkIndex";
import { deeper, degrees, fullStack, realPeople, started } from "@/content/chapters";
import { events } from "@/content/events";
import { finbot, openSource, stats } from "@/content/openSource";
import { fullStackProjects, realPeopleProjects } from "@/content/projects";
import { next, site } from "@/content/site";

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

// Rows for "Selected work": strongest first, each linking to the chapter that tells its story.
const workRows = [
  ...realPeopleProjects.map((p) => ({ ...p, chapter: realPeople.id })),
  ...fullStackProjects.map((p) => ({ ...p, chapter: fullStack.id })),
].map(({ id, name, tagline, live, image, chapter }) => ({ id, name, tagline, live, image, chapter }));

export default function Home() {
  let n = 0; // running chapter number
  return (
    <>
      <a href="#main" className="sr-only z-90 rounded-md bg-ink px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Skip to content
      </a>
      <Gate />
      <Hero />

      <main id="main">
        <Marquee />

        <Chapter
          index={++n}
          chapter={{ id: "work", command: "git log --oneline", title: "Selected work", intro: "The short version. Every project is one click from a live demo; the story behind each one is further down." }}
        >
          <Commit size="small" className="mt-2">
            <WorkIndex rows={workRows} />
          </Commit>
        </Chapter>

        <Chapter index={++n} chapter={started}>
          <SmallCommits items={started.items} />
        </Chapter>

        <Chapter index={++n} chapter={degrees}>
          <DegreeLanes />
        </Chapter>

        <Chapter index={++n} chapter={fullStack}>
          <Gallery projects={fullStackProjects} />
        </Chapter>

        <Chapter index={++n} chapter={realPeople}>
          <Gallery projects={realPeopleProjects} />
        </Chapter>

        <Chapter index={++n} chapter={deeper}>
          {deeper.team.map((t) => (
            <Commit key={t.id} className="mt-16">
              <article aria-labelledby={`${t.id}-name`} className="max-w-[68ch]">
                <p className="font-mono text-sm text-muted">team project</p>
                <h3 id={`${t.id}-name`} className="condensed mt-1 font-display text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
                  {t.name}
                </h3>
                <p className="mt-2 text-muted">{t.about}</p>
                <p className="mt-3">
                  <span className="font-medium text-main">My part: </span>
                  {t.myPart}
                </p>
                <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-medium">
                  {t.links.map((l) => (
                    <a key={l.href} className="link" href={l.href} {...newTab}>
                      {l.label}<span className="sr-only"> for {t.name} (opens in a new tab)</span>
                    </a>
                  ))}
                </p>
              </article>
            </Commit>
          ))}

          <h3 className="sr-only">Hackathons</h3>
          <SmallCommits items={deeper.events} className="mt-16" />
        </Chapter>

        <Chapter index={++n} chapter={openSource}>
          <Commit className="mt-14">
            <p className="condensed font-display text-[6rem] leading-[0.85] font-extrabold text-main sm:text-[9rem]">
              {String(stats.merged).padStart(2, "0")}
            </p>
            <p className="mt-2 font-display text-2xl font-semibold sm:text-3xl">merged pull requests</p>
            <p className="mt-1 text-muted">
              across {stats.repos} repositories ·{" "}
              <a className="link" href="https://github.com/search?q=author%3Asam987-dek+is%3Apr+is%3Amerged&type=pullrequests" {...newTab}>
                see them on GitHub
              </a>
            </p>
          </Commit>

          {[finbot].map((o) => (
            <Commit key={o.title} className="mt-12">
              <h3 className="font-display text-2xl font-semibold">{o.title}</h3>
              <p className="mt-1 max-w-[62ch] text-muted">{o.note}</p>
              {o.links.map((l) => (
                <a key={l.href} className="link mt-2 inline-block font-medium" href={l.href} {...newTab}>
                  {l.label}
                </a>
              ))}
            </Commit>
          ))}
        </Chapter>

        {events.items.length > 0 && (
          <Chapter index={++n} chapter={events}>
            <SmallCommits items={events.items} />
          </Chapter>
        )}

        <Chapter index={++n} chapter={next} last>
          <Commit className="mt-12">
            <h3 className="font-display text-xl font-semibold">Learning now</h3>
            <p className="mt-1 text-muted">{next.learning.join(" · ")}</p>
          </Commit>

          <Commit size="chapter" className="mt-20">
            <p className="font-mono text-sm text-muted">HEAD → main</p>
            <p className="condensed mt-2 max-w-[18ch] font-display text-5xl leading-[0.92] font-extrabold tracking-tight uppercase sm:text-7xl">
              Let&apos;s build something.
            </p>
            <p className="mt-6 max-w-[52ch] text-lg text-muted">{next.ask}</p>
            <p className="mt-8 flex flex-wrap items-center gap-3">
              <a href={`mailto:${site.email}`} className="btn btn--solid" data-magnetic>
                Email me
              </a>
              <a href={site.resume} download className="btn btn--ghost" data-magnetic>
                Download résumé
              </a>
            </p>
            <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-muted">
              <a className="link" href={site.github} {...newTab}>GitHub</a>
              <a className="link" href={site.linkedin} {...newTab}>LinkedIn</a>
            </p>
            <p className="mt-12 text-sm text-muted">{next.offline}</p>
          </Commit>
        </Chapter>
      </main>

      <Interactions />
      <Motion />
    </>
  );
}
