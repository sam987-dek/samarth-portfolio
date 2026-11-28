"use client";

import { useEffect, useRef } from "react";

/*
  Two small pointer effects, only for mouse/trackpad users with motion allowed:
  - a ring that trails the cursor and grows over anything clickable
  - "magnetic" buttons ([data-magnetic]) that lean towards the pointer
  The normal cursor stays visible, so nothing depends on the ring.
*/
export default function Interactions() {
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js-motion") || !matchMedia("(pointer: fine)").matches) return;
    const el = ring.current!;
    const pos = { x: innerWidth / 2, y: innerHeight / 2, tx: innerWidth / 2, ty: innerHeight / 2 };
    let raf = 0;

    const loop = () => {
      pos.x += (pos.tx - pos.x) * 0.18; // trail behind the pointer a little
      pos.y += (pos.ty - pos.y) * 0.18;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      root.classList.add("has-cursor");
      const target = e.target as Element;
      el.classList.toggle("is-hover", Boolean(target.closest("a, button, summary, [data-cursor]")));

      // Magnetic pull: move the button up to 30% of the pointer's offset from its centre.
      const mag = target.closest<HTMLElement>("[data-magnetic]");
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((b) => {
        if (b !== mag) b.style.transform = "";
      });
      if (mag) {
        const r = mag.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.3;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
        mag.style.transform = `translate(${dx}px, ${dy}px)`;
      }
    };
    const onLeave = () => root.classList.remove("has-cursor");

    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      root.classList.remove("has-cursor");
    };
  }, []);

  return <div ref={ring} className="cursor" aria-hidden="true" />;
}
