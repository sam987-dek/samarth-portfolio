"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content/types";

type Row = Pick<Project, "id" | "name" | "tagline" | "live" | "image"> & { chapter: string };

/*
  "Selected work": one row per project, each one click from its live demo.
  On mouse devices, hovering a row floats its screenshot next to the cursor.
*/
export default function WorkIndex({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = preview.current!;
    const pos = { x: 0, y: 0, tx: 0, ty: 0 };
    let raf = 0;
    const loop = () => {
      pos.x += (pos.tx - pos.x) * 0.14;
      pos.y += (pos.ty - pos.y) * 0.14;
      el.style.transform = `translate3d(${pos.x + 24}px, ${pos.y - 110}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: PointerEvent) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
    };
    window.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <>
      <ol className="mt-10 border-t border-rule" onPointerLeave={() => setActive(null)}>
        {rows.map((r, n) => (
          <li
            key={r.id}
            className="group relative border-b border-rule"
            onPointerEnter={() => setActive(r.id)}
          >
            <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-2 py-5 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:py-6">
              <span className="font-mono text-sm text-muted">{String(n + 1).padStart(2, "0")}</span>
              <a
                href={`#${r.chapter}`}
                data-cursor
                className="condensed font-display text-4xl leading-none font-extrabold tracking-tight uppercase transition-[color,transform] duration-300 group-hover:translate-x-2 group-hover:text-main sm:text-6xl"
              >
                {r.name}
              </a>
              <span className="col-start-2 mt-2 text-muted sm:col-start-auto sm:mt-0 sm:max-w-[28ch] sm:text-right">
                {r.tagline}{" "}
                {r.live && (
                  <a className="link whitespace-nowrap text-ink" href={r.live} target="_blank" rel="noopener noreferrer">
                    Live demo<span className="sr-only"> of {r.name} (opens in a new tab)</span>
                  </a>
                )}
              </span>
            </div>
          </li>
        ))}
      </ol>

      {/* The floating preview. Decorative: every project has its own section with the same image. */}
      <div ref={preview} className={`preview hidden overflow-hidden rounded-md shadow-2xl md:block ${active ? "is-on" : ""}`} aria-hidden="true">
        {rows.map((r) =>
          r.image ? (
            <Image
              key={r.id}
              src={r.image}
              alt=""
              fill
              sizes="22rem"
              className={`object-cover object-top transition-opacity duration-300 ${active === r.id ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}
      </div>
    </>
  );
}
