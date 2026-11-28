import { degrees } from "@/content/chapters";
import { examPortal } from "@/content/projects";
import Commit from "./Commit";
import ProjectEntry from "./ProjectEntry";

type School = typeof degrees.scaler;

/*
  The branch. Lane A (Scaler) keeps the trunk's x; lane B (IIT Madras) curves out to --xb.
  On phones --xb is near the right edge of the rail; from md up it's the centre of the
  second column's rail, i.e. 50% of the width + half the gap + half a rail.
*/
const laneB = "[--xb:calc(var(--rail)-0.75rem)] md:[--xb:calc(50%+var(--gap)/2+var(--rail)/2)]";

function SchoolBlock({ school, lane }: { school: School; lane: "scaler" | "iitm" }) {
  return (
    <>
      <p className="font-mono text-sm text-muted">{lane === "scaler" ? "branch: scaler" : "branch: iitm"}</p>
      <h3 className={`condensed mt-1 font-display text-3xl font-extrabold tracking-tight uppercase ${lane === "scaler" ? "text-scaler" : "text-iitm"}`}>
        {school.name}
      </h3>
      <p className="mt-1">{school.degree}</p>
      <p className="text-sm text-muted">{school.meta}</p>
    </>
  );
}

export default function DegreeLanes() {
  return (
    <>
    <div className={`relative mt-12 ${laneB}`}>
      {/* Lane A: recolours the trunk while the two degrees run side by side. */}
      <div className="lane-scaler" aria-hidden="true">
        <span className="trunk" data-grow />
      </div>

      {/* Lane B: an elbow out of the trunk, its own line, and an elbow back in. */}
      <div className="lane-iitm" aria-hidden="true">
        <span className="elbow elbow--out" data-wipe="right" />
        <span className="trunk top-16! bottom-16! [--x:var(--xb)]" data-grow />
        <span className="elbow elbow--in" data-wipe="down" />
      </div>

      <div className="grid gap-y-14 py-24 md:grid-cols-2 md:gap-x-(--gap)">
        <Commit lane="scaler">
          <SchoolBlock school={degrees.scaler} lane="scaler" />
        </Commit>
        {/* On phones this row starts at the left edge, so the node is pushed to lane B's x. */}
        <div className="[--x:var(--xb)] md:[--x:calc(var(--rail)/2)]">
          <Commit lane="iitm">
            <SchoolBlock school={degrees.iitm} lane="iitm" />
          </Commit>
          <ProjectEntry project={examPortal} lane="iitm" />
        </div>
      </div>

    </div>
    <Commit className="mt-10 pb-2">
      <p className="font-mono text-sm text-muted">git merge iitm</p>
      <p className="mt-1 max-w-[62ch]">{degrees.mergeNote}</p>
    </Commit>
    </>
  );
}
