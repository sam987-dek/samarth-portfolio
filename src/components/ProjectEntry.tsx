import type { Lane, Project } from "@/content/types";
import Commit from "./Commit";

/** A featured project: name, one line, links up front; the full story behind "How I built it". */
export default function ProjectEntry({ project, lane = "main" }: { project: Project; lane?: Lane }) {
  const p = project;
  return (
    <Commit lane={lane} open={Boolean(p.status)} className="mt-14">
      <article aria-labelledby={`${p.id}-name`} className="max-w-[68ch]">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 id={`${p.id}-name`} className="condensed font-display text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">
            {p.name}
          </h3>
          {p.status && (
            <span className="rounded-full border border-rule px-2.5 py-0.5 text-sm text-muted">{p.status}</span>
          )}
        </div>
        <p className="mt-1.5">{p.tagline}</p>

        {(p.live || p.code) && (
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-medium">
            {p.live && (
              <a className="link" href={p.live} target="_blank" rel="noopener noreferrer">
                Live demo<span className="sr-only"> of {p.name} (opens in a new tab)</span>
              </a>
            )}
            {p.code && (
              <a className="link" href={p.code} target="_blank" rel="noopener noreferrer">
                Code<span className="sr-only"> for {p.name} on GitHub (opens in a new tab)</span>
              </a>
            )}
          </p>
        )}

        <details className="more mt-4 border-t border-rule">
          <summary className="flex items-center gap-2 py-3 text-sm font-medium text-muted hover:text-ink">
            <svg className="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
              <path d="M3 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            How I built it
          </summary>
          <dl className="grid gap-4 pb-2 sm:grid-cols-[9rem_1fr] sm:gap-x-6">
            <dt className="font-medium">The problem</dt>
            <dd className="-mt-3 text-muted sm:mt-0">{p.problem}</dd>
            <dt className="font-medium">What I built</dt>
            <dd className="-mt-3 text-muted sm:mt-0">{p.built}</dd>
            <dt className="font-medium">Hard part</dt>
            <dd className="-mt-3 text-muted sm:mt-0">{p.hardPart}</dd>
            <dt className="font-medium">Stack</dt>
            <dd className="-mt-3 sm:mt-0">
              <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
                {p.stack.map((s) => (
                  <li key={s} className="font-mono">{s}</li>
                ))}
              </ul>
            </dd>
          </dl>
        </details>
      </article>
    </Commit>
  );
}
