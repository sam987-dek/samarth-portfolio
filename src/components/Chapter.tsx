import type { ReactNode } from "react";
import type { ChapterIntro } from "@/content/types";
import Commit from "./Commit";
import SplitWords from "./SplitWords";

type Props = {
  chapter: ChapterIntro;
  /** Chapter number, shown big and outlined behind the heading. */
  index?: number;
  children?: ReactNode;
  /** Stop the line at the last node instead of running into the next section. */
  last?: boolean;
};

/** A chapter: one stretch of the commit line, a heading commit, then its children. */
export default function Chapter({ chapter, index, children, last }: Props) {
  return (
    <section id={chapter.id} aria-labelledby={`${chapter.id}-title`} className="relative scroll-mt-8">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* The trunk for this chapter, inset by the page gutter so it lines up with the nodes. */}
        <div className="pointer-events-none absolute inset-y-0 left-4 right-4 sm:left-6 sm:right-6 lane-main" aria-hidden="true">
          <span className="trunk" data-grow style={last ? { bottom: "auto", height: "calc(100% - 9rem)" } : undefined} />
        </div>

        {index !== undefined && (
          <span
            aria-hidden="true"
            className="chapter-no condensed pointer-events-none absolute top-10 right-4 font-display text-[7rem] leading-none font-extrabold select-none sm:right-6 sm:text-[13rem]"
          >
            {String(index).padStart(2, "0")}
          </span>
        )}

        <div className={`relative pt-24 sm:pt-36 ${last ? "pb-28" : "pb-4"}`}>
          <Commit size="chapter">
            <p className="font-mono text-sm text-muted">{chapter.command}</p>
            <h2
              id={`${chapter.id}-title`}
              data-split
              className="condensed mt-2 font-display text-[2.75rem] leading-[0.95] font-extrabold tracking-tight uppercase sm:text-7xl"
            >
              <SplitWords text={chapter.title} />
            </h2>
            <p className="mt-5 max-w-[62ch] text-muted">{chapter.intro}</p>
          </Commit>
          {children}
        </div>
      </div>
    </section>
  );
}
