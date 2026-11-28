import Image from "next/image";
import type { CSSProperties } from "react";
import { hero, site } from "@/content/site";
import HeroShader from "./HeroShader";

// Stagger index for the CSS load animation (see globals.css). TS needs the cast for custom properties.
const i = (n: number) => ({ "--i": n }) as CSSProperties;

/** The name, one letter per span so each can rise on load. */
function Letters({ word, offset }: { word: string; offset: number }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]" aria-hidden="true">
      {[...word].map((ch, n) => (
        <span key={n} data-letter style={i(offset + n)} className="inline-block">
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const [first, last] = site.name.toUpperCase().split(" ");
  return (
    <header className="relative isolate flex min-h-svh flex-col overflow-hidden">
      {/* Live WebGL gradient. A static CSS glow sits under it for reduced motion / no WebGL. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_75%_35%,rgba(60,196,140,0.14),transparent_70%),radial-gradient(40%_40%_at_90%_80%,rgba(134,170,240,0.10),transparent_70%)]"
      />
      <HeroShader />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 pt-16 pb-16 sm:px-6 sm:pt-24">
        {/* The first stretch of line, from the initial commit down. */}
        <div className="pointer-events-none absolute inset-y-0 left-4 right-4 sm:left-6 sm:right-6 lane-main" aria-hidden="true">
          <span className="trunk top-[calc(4rem+0.9rem)]! sm:top-[calc(6rem+0.9rem)]!" data-hero-line />
        </div>

        <div className="commit lane-main flex-1">
          <span aria-hidden="true" className="node node--chapter" data-hero-node />
          <div className="col-start-2 flex min-w-0 flex-col">
            <p data-hero style={i(0)} className="font-mono text-sm text-muted">{hero.command}</p>

            <p data-hero style={i(1)} className="mt-8 font-display text-2xl text-muted sm:text-3xl">
              {hero.greeting}
            </p>
            <h1
              aria-label={site.name}
              className="condensed font-display text-[clamp(4.5rem,19vw,13.5rem)] leading-[0.82] font-extrabold tracking-[-0.02em]"
            >
              <Letters word={first} offset={0} />
              <span className="block pl-[0.6em] text-main">
                <Letters word={last} offset={first.length} />
              </span>
            </h1>

            <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <div>
                <p data-hero style={i(2)} className="font-display text-xl sm:text-2xl">{hero.aka}</p>
                <p data-hero style={i(3)} className="mt-3 max-w-[52ch] text-lg text-muted">{hero.lead}</p>
                <p data-hero style={i(4)} className="mt-4 max-w-[52ch] text-lg font-medium text-main">{hero.now}</p>

                <div data-hero style={i(5)} className="mt-8 flex flex-wrap gap-3">
                  <a href="#work" className="btn btn--solid" data-magnetic>
                    {hero.primaryCta}
                  </a>
                  <a href={site.resume} download className="btn btn--ghost" data-magnetic>
                    {hero.secondaryCta}
                  </a>
                </div>

                <p data-hero style={i(6)} className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-muted">
                  <span>{site.location}</span>
                  <a className="link" href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                  <a className="link" href={site.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a className="link" href={`mailto:${site.email}`}>Email</a>
                </p>
              </div>

              {/* Square photo frame with corner ticks in the lane colours. */}
              <div data-hero style={i(4)} className="frame size-44 shrink-0 sm:size-56">
                {site.photo ? (
                  <Image
                    src={site.photo}
                    alt={`${site.name}, smiling, outdoors at night`}
                    width={448}
                    height={448}
                    sizes="(min-width: 640px) 14rem, 11rem"
                    className="size-full object-cover grayscale-[35%] transition duration-500 hover:grayscale-0"
                  />
                ) : (
                  <div role="img" aria-label={`${site.name}, photo coming soon`} className="grid size-full place-items-center border border-rule font-display text-5xl font-bold text-muted">
                    SP
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
