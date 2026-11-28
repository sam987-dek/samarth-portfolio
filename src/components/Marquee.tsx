import { stack } from "@/content/site";

/** A slow strip of the stack. The list is doubled so the loop has no seam. */
export default function Marquee() {
  const items = [...stack, ...stack];
  return (
    <div className="marquee overflow-hidden border-y border-rule py-5">
      <p className="sr-only">Stack: {stack.join(", ")}</p>
      <ul className="marquee-track flex w-max gap-10 whitespace-nowrap" aria-hidden="true">
        {items.map((s, n) => (
          <li key={n} className="condensed flex items-center gap-10 font-display text-3xl font-bold tracking-tight uppercase sm:text-5xl">
            {s}
            <span className="size-2.5 rounded-full bg-main" />
          </li>
        ))}
      </ul>
    </div>
  );
}
