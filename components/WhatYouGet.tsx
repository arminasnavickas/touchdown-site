import Reveal from "./Reveal";
import TypewriterText from "./TypewriterText";
import type { WhatYouGetItem } from "@/lib/content";

export default function WhatYouGet({
  items,
  heading,
}: {
  items: WhatYouGetItem[];
  heading: string;
}) {
  return (
    // A light supporting beat between How It Works and Training Rhythm, not
    // a section of its own weight - py and the heading-to-list gap trimmed
    // down from the site's flat py-20/gap-14 so a handful of short
    // title/copy rows doesn't sit inside as much empty space as the bigger
    // sections around it.
    <section className="relative flex flex-col items-center gap-7 px-6 py-10 md:gap-9 md:px-16 md:py-14">
      <Reveal className="relative z-10">
        <h2 className="text-center font-switzer text-2xl font-light tracking-tight text-white md:text-4xl">
          {heading}
        </h2>
      </Reveal>
      {/* max-w-4xl (was max-w-6xl, a one-off ~1152px container that didn't
          match any other section) - reuses the same 896px width already
          established for paired/list content elsewhere (Faq, OurFriends),
          instead of the site alternating between three unrelated
          container widths. At 2 columns this keeps each line of body copy
          in the ~70-char range that's actually comfortable to read, rather
          than stretching to the full section width. */}
      <div className="relative z-10 w-full max-w-4xl divide-y divide-white/10">
        {items.map((item, i) => (
          <Reveal key={item.title} delay={i * 80}>
            <div className="grid grid-cols-1 items-center gap-4 py-7 md:grid-cols-2 md:gap-12 md:py-8">
              <p className="font-switzer text-2xl font-medium leading-none tracking-tight text-white md:text-3xl">
                <TypewriterText text={item.title} />
              </p>
              <p className="font-switzer text-body font-light leading-relaxed text-white/70">
                {item.copy}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
