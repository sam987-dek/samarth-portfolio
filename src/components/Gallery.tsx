import Image from "next/image";
import type { Project } from "@/content/types";

/*
  Featured projects as big panels. On screens 1024px+ with motion on, it becomes a sideways
  strip the mouse steers (Motion.tsx), and the commit line turns horizontal across the top. On phones,
  with reduced motion, or without JS, it's a normal vertical list on the main line.
*/
export default function Gallery({ projects }: { projects: Project[] }) {
  return (
    <>
    <p className="gallery-hint mt-8 pl-[var(--rail)] font-mono text-sm text-muted">
      ← move your cursor left or right to browse · keep scrolling to move on ↓
    </p>
    <div className="gallery mt-2" data-gallery>
      <div className="gallery-track" data-track>
        <span className="gallery-line" data-gline aria-hidden="true" />
        {projects.map((p, n) => (
          <article key={p.id} id={`p-${p.id}`} aria-labelledby={`${p.id}-name`} className="panel lane-main">
            <span aria-hidden="true" data-gnode className="node" />
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
              {p.image && (
                <a
                  href={p.live ?? p.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor
                  className="panel-shot relative block aspect-[16/10] overflow-hidden rounded-md border border-rule lg:aspect-auto"
                >
                  <Image
                    src={p.image}
                    alt={`Screenshot of ${p.name}`}
                    fill
                    sizes="(min-width: 1024px) 46vw, 92vw"
                    className="object-cover object-left-top"
                  />
                </a>
              )}
              <div className="min-w-0">
                <p className="font-mono text-sm text-muted">
                  {String(n + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </p>
                <h3 id={`${p.id}-name`} className="condensed mt-1 font-display text-5xl leading-[0.9] font-extrabold tracking-tight uppercase sm:text-6xl">
                  {p.name}
                </h3>
                <p className="mt-3 text-lg">{p.tagline}</p>

                <dl className="mt-5 space-y-3 text-[0.95rem]">
                  <div>
                    <dt className="text-sm font-semibold text-main">The problem</dt>
                    <dd className="text-muted">{p.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-main">Hard part</dt>
                    <dd className="text-muted">{p.hardPart}</dd>
                  </div>
                </dl>

                <details className="more mt-3 border-t border-rule">
                  <summary className="flex items-center gap-2 py-2.5 text-sm font-medium text-muted hover:text-ink">
                    <svg className="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
                      <path d="M3 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
                    What I built
                  </summary>
                  <p className="pb-2 text-[0.95rem] text-muted">{p.built}</p>
                </details>

                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted" aria-label="Stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>

                <p className="mt-5 flex flex-wrap gap-3">
                  {p.live && (
                    <a className="btn btn--solid min-h-11! px-5!" href={p.live} target="_blank" rel="noopener noreferrer" data-magnetic>
                      Live demo<span className="sr-only"> of {p.name} (opens in a new tab)</span>
                    </a>
                  )}
                  {p.code && (
                    <a className="btn btn--ghost min-h-11! px-5!" href={p.code} target="_blank" rel="noopener noreferrer" data-magnetic>
                      Code<span className="sr-only"> for {p.name} on GitHub (opens in a new tab)</span>
                    </a>
                  )}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
    </>
  );
}
