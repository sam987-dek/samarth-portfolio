import type { CSSProperties, ReactNode } from "react";
import type { Lane } from "@/content/types";

type Props = {
  lane?: Lane;
  size?: "chapter" | "normal" | "small";
  /** Hollow node, for work that isn't finished yet. */
  open?: boolean;
  /** Extra classes, e.g. padding. */
  className?: string;
  /** Override where the node sits (used by the IIT Madras lane on mobile). */
  style?: CSSProperties;
  children: ReactNode;
};

/** One row on the line: a node in the rail, content to its right. */
export default function Commit({ lane = "main", size = "normal", open, className = "", style, children }: Props) {
  const sizeClass = size === "chapter" ? "node--chapter" : size === "small" ? "node--small" : "";
  return (
    <div className={`commit lane-${lane} ${className}`} style={style}>
      <span aria-hidden="true" data-node className={`node ${sizeClass} ${open ? "node--open" : ""}`} />
      <div className="col-start-2 min-w-0">{children}</div>
    </div>
  );
}
