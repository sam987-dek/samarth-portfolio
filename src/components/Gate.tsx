import Image from "next/image";
import type { CSSProperties } from "react";
import { fullStackProjects, realPeopleProjects } from "@/content/projects";
import { gate, introLog, site } from "@/content/site";

const i = (n: number) => ({ "--i": n }) as CSSProperties;

/*
  Entry gate: "Want to see the PORTFOLIO". The word is cut out of the screen (SVG mask), and
  through its letters you see a drifting collage of the project pages. Scrolling dives into the
  word: it zooms through the "I" until the collage fills the screen, then the collage shatters
  (every tile flies off with a spin) and the site is underneath. All the driving is the small script in layout.tsx; styles are .gate-* in
  globals.css. Decorative, so hidden from screen readers; not shown with JS off or reduced motion.
*/
export default function Gate() {
  const shots = [...realPeopleProjects, ...fullStackProjects].flatMap((p) => (p.image ? [p.image] : []));
  // 3x3 grid of project pages. Rotated by one so a bright page (not dark HaqDaar) sits in the
  // centre, which is what phones see through the letters.
  const ring = [...shots.slice(1), ...shots.slice(0, 1)];
  const tiles = [...ring, ...ring, ...ring].slice(0, 9);

  // Where each tile flies when the collage shatters: straight out from the centre of the grid,
  // with a spin. Row r, column c (0..2); the middle tile drops down.
  const flight = (n: number) => {
    const c = (n % 3) - 1;
    const r = Math.floor(n / 3) - 1;
    const dx = c * 120 + (c === 0 ? (r === 0 ? -30 : 30) : 0);
    const dy = r === 0 && c === 0 ? 130 : r * 120;
    return { "--i": n, "--dx": `${dx}vw`, "--dy": `${dy}vh`, "--rot": `${c * 28 + r * 14 + (c === 0 && r === 0 ? 20 : 0)}deg` } as CSSProperties;
  };
  const strip = gate.strips.join("  ·  ") + "  ·  ";

  return (
    <div className="gate" aria-hidden="true">
      {/* 1. The collage behind the word. */}
      <div className="gate-collage-wrap">
        <div className="gate-collage">
          {tiles.map((src, n) => (
            <div key={n} className="gate-tile" style={flight(n)}>
              {/* Only the middle row is on screen at first (on phones, only it is); the rest can load lazily. */}
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, 34vw"
                quality={40}
                loading={n >= 3 && n <= 5 ? "eager" : "lazy"}
                className="object-cover object-top"
              />
            </div>
          ))}
        </div>
      </div>

      {/* 2. The dark screen with the word cut out. #gate-zoom groups are scaled by the script. */}
      <svg className="gate-svg" width="100%" height="100%">
        <defs>
          <mask id="gate-mask">
            <rect width="100%" height="100%" fill="#fff" />
            <g className="gate-zoom">
              <text id="gate-word" className="gate-word" x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill="#000">
                {gate.word}
              </text>
            </g>
          </mask>
        </defs>
        <rect className="gate-dark" width="100%" height="100%" style={{ fill: "var(--bg)" }} mask="url(#gate-mask)" />
        <g className="gate-zoom gate-dark">
          <text className="gate-word gate-outline" x="50%" y="50%" textAnchor="middle" dominantBaseline="central">
            {gate.word}
          </text>
        </g>
      </svg>

      {/* 3. Everything around the word. */}
      <div className="gate-ui">
        <div className="absolute top-6 left-6 font-mono text-[11px] text-muted sm:top-8 sm:left-8 sm:text-xs">
          <p className="gate-log" style={i(0)}>$ git log --oneline</p>
          {introLog.map((line, k) => (
            <p key={line} className="gate-log" style={i(k + 1)}>
              <span className="text-main">*</span> {line}
            </p>
          ))}
        </div>

        <div className="absolute top-8 right-8 hidden text-right font-mono text-xs text-muted sm:block">
          <p className="gate-fadein">{site.name}</p>
          <p className="gate-fadein">{site.location}</p>
        </div>

        <div className="condensed absolute inset-x-0 top-[22%] overflow-hidden font-display text-[12vw] leading-none font-extrabold whitespace-nowrap uppercase opacity-60 sm:text-[7vw]">
          <p className="gate-strip gate-strip--l inline-block">{strip.repeat(4)}</p>
        </div>
        <div className="condensed absolute inset-x-0 bottom-[16%] overflow-hidden font-display text-[12vw] leading-none font-extrabold whitespace-nowrap uppercase opacity-60 sm:text-[7vw]">
          <p className="gate-strip gate-strip--r inline-block">{strip.repeat(4)}</p>
        </div>

        <p className="gate-kicker gate-fadein font-display text-2xl text-ink sm:text-4xl" style={i(1)}>
          {gate.kicker}
        </p>

        <div className="gate-below flex justify-center">
          <div className="gate-hint flex items-center gap-3 text-muted">
            <span className="relative flex h-9 w-[1.35rem] justify-center rounded-full border-2 border-current pt-1.5">
              <span className="gate-wheel block h-2 w-1 rounded-full bg-main" />
            </span>
            <span className="font-mono text-sm">
              <span className="sm:hidden">{gate.hintTouch}</span>
              <span className="hidden sm:inline">{gate.hint} · or press any key</span>
            </span>
          </div>
        </div>

        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-6 sm:inset-x-8 sm:bottom-8">
          <span className="font-mono text-xs text-muted">git checkout portfolio</span>
          <span className="condensed font-display text-5xl leading-none font-extrabold sm:text-7xl">
            <span id="gate-count">0</span>
            <span className="text-main">%</span>
          </span>
        </div>
        <span className="gate-bar absolute inset-x-0 bottom-0 h-[3px] bg-main shadow-[0_0_18px_var(--main)]" />
      </div>
    </div>
  );
}
