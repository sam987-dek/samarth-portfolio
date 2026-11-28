import type { SmallCommit } from "@/content/types";
import Commit from "./Commit";

/** A run of small nodes: early projects, hackathons, merged PRs. */
export default function SmallCommits({ items, className = "mt-10" }: { items: SmallCommit[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.id} className="mt-5 first:mt-0">
          <Commit size="small">
            <p className="max-w-[68ch]">
              <span className="font-medium">{item.title}</span>
              {item.note && <span className="text-muted">. {item.note}</span>}
              {item.links?.map((l) => (
                <a key={l.href} className="link ml-3 text-sm whitespace-nowrap text-muted" href={l.href} target="_blank" rel="noopener noreferrer">
                  {l.label}<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ))}
            </p>
          </Commit>
        </li>
      ))}
    </ul>
  );
}
