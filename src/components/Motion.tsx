"use client";

import { useEffect } from "react";

/*
  Scroll motion lives here (the hero load and the entry gate are CSS + the script in layout.tsx).
  It only runs when <html> has the `js-motion` class, which the script in layout.tsx adds
  unless the visitor prefers reduced motion. Without it the page is static: line fully
  drawn, every node lit, galleries as plain vertical lists.

  The trick that keeps line and nodes in sync: everything uses the same scroll position,
  "70% down the viewport". A segment grows from when its top hits that point until its
  bottom does, so the tip of the line is always at 70%, and a node lights up exactly when
  the tip reaches it.
*/
const MARK = "top 70%";
const END = "bottom 70%";

export default function Motion() {
  useEffect(() => {
    if (!document.documentElement.classList.contains("js-motion")) return;
    let cleanup = () => {};
    let cancelled = false;

    // GSAP + Lenis load lazily once the browser is idle, so they never block first paint
    // or the page becoming interactive.
    const start = async () => {
      const [{ default: gsap }, { ScrollTrigger }, { default: Lenis }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("lenis"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      // Smooth scrolling. `anchors: true` makes in-page links scroll smoothly too.
      const lenis = new Lenis({ anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000); // GSAP gives seconds, Lenis wants ms
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Don't scroll while the entry gate is up; start once it has opened.
      const root = document.documentElement;
      const onGateDone = () => {
        lenis.start();
        ScrollTrigger.refresh();
      };
      if (!root.classList.contains("gate-done")) {
        lenis.stop();
        window.addEventListener("gate:done", onGateDone, { once: true });
      }

      const light = (node: HTMLElement, opts: ScrollTrigger.Vars) =>
        ScrollTrigger.create({
          trigger: node,
          ...opts,
          onEnter: () => node.classList.add("is-lit"),
          onLeaveBack: () => node.classList.remove("is-lit"),
        });

      const mm = gsap.matchMedia();
      const ctx = gsap.context(() => {
        // 1. Line segments grow with scroll.
        gsap.utils.toArray<HTMLElement>("[data-grow]").forEach((el) => {
          gsap.fromTo(el, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: el, start: MARK, end: END, scrub: true } });
        });

        // 2. Branch and merge elbows are revealed with a clip-path wipe.
        gsap.utils.toArray<HTMLElement>("[data-wipe]").forEach((el) => {
          const from = el.dataset.wipe === "right" ? "inset(0% 100% 0% 0%)" : "inset(0% 0% 100% 0%)";
          gsap.fromTo(
            el,
            { clipPath: from },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: { trigger: el, start: MARK, end: END, scrub: true } },
          );
        });

        // 3. Nodes light up when the line reaches them, and go dark again if you scroll back.
        gsap.utils.toArray<HTMLElement>("[data-node]").forEach((node) => light(node, { start: MARK }));

        // 4. Chapter headings: words slide up from behind a mask, once.
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((h) => {
          gsap.to(h.querySelectorAll(".wi"), {
            y: 0,
            duration: 0.9,
            stagger: 0.06,
            ease: "power4.out",
            scrollTrigger: { trigger: h, start: "top 88%", once: true },
          });
        });

        // 5. Galleries (1024px+). No pinning: vertical scroll goes straight past them.
        //    Each gallery is a sideways scroller that the mouse steers: cursor on the left shows
        //    the first project, on the right the last. Trackpad swipes, keyboard focus and
        //    touch still scroll it natively.
        mm.add("(min-width: 1024px)", () => {
          const offs: (() => void)[] = [];
          gsap.utils.toArray<HTMLElement>("[data-gallery]").forEach((g) => {
            const line = g.querySelector<HTMLElement>("[data-gline]")!;
            const nodes = [...g.querySelectorAll<HTMLElement>("[data-gnode]")];
            const max = () => g.scrollWidth - g.clientWidth;
            let target = 0;
            let raf = 0;

            // Same rule as the vertical line: its tip sits 70% across the screen, and a node lights
            // when the tip reaches it. Nothing draws until the gallery itself reaches the 70% mark.
            const update = () => {
              const reached = g.getBoundingClientRect().top < innerHeight * 0.7;
              const start = line.offsetLeft - g.scrollLeft;
              const scale = reached ? (innerWidth * 0.7 - start) / line.offsetWidth : 0;
              gsap.set(line, { scaleX: gsap.utils.clamp(0, 1, scale) });
              nodes.forEach((n) => n.classList.toggle("is-lit", reached && n.getBoundingClientRect().left < innerWidth * 0.7));
            };

            // Ease the scroll position towards the target, a little each frame.
            const step = () => {
              const d = target - g.scrollLeft;
              g.scrollLeft += d * 0.08;
              raf = Math.abs(d) > 0.5 ? requestAnimationFrame(step) : 0;
            };
            const onMove = (e: PointerEvent) => {
              if (e.pointerType !== "mouse") return;
              // The outer 15% on each side is a dead zone, so both ends are easy to reach.
              const t = gsap.utils.clamp(0, 1, (e.clientX - innerWidth * 0.15) / (innerWidth * 0.7));
              target = t * max();
              if (!raf) raf = requestAnimationFrame(step);
            };
            // A sideways trackpad swipe takes over from the mouse.
            const onWheel = (e: WheelEvent) => {
              if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
              cancelAnimationFrame(raf);
              raf = 0;
            };

            g.addEventListener("pointermove", onMove);
            g.addEventListener("wheel", onWheel, { passive: true });
            g.addEventListener("scroll", update, { passive: true });
            window.addEventListener("scroll", update, { passive: true });
            update();
            offs.push(() => {
              cancelAnimationFrame(raf);
              g.removeEventListener("pointermove", onMove);
              g.removeEventListener("wheel", onWheel);
              g.removeEventListener("scroll", update);
              window.removeEventListener("scroll", update);
            });
          });
          return () => offs.forEach((off) => off());
        });
        // Phones and tablets: galleries are vertical, so their nodes behave like any other.
        mm.add("(max-width: 1023px)", () => {
          gsap.utils.toArray<HTMLElement>("[data-gnode]").forEach((node) => light(node, { start: MARK }));
        });
      });

      // Images and fonts change heights after load; re-measure once everything is in.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);

      cleanup = () => {
        window.removeEventListener("load", refresh);
        window.removeEventListener("gate:done", onGateDone);
        mm.revert();
        ctx.revert();
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    };

    // Safari has no requestIdleCallback, so fall back to a short timeout.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    idle(() => void start());

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return null;
}
