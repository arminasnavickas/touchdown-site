"use client";

import Blob from "./Blob";
import FadeImage from "./FadeImage";
import { useLightbox } from "./LightboxContext";
import BookInButton from "./BookInButton";

export default function WhoWeAre({
  heading,
  copy,
  image,
  imagePosition,
}: {
  heading: string;
  copy: string;
  image: string;
  imagePosition: string;
}) {
  const { openLightbox } = useLightbox();
  const paragraphs = copy.split(/(?<=[.?"])\s+(?=[A-Z])/);

  return (
    <section
      id="about-us"
      className="relative flex flex-col items-center gap-10 px-6 py-[40px] md:px-16 md:py-20 lg:flex-row lg:items-center lg:justify-between lg:gap-16 scroll-mt-28"
    >
      {/* Diagonal surface light beams entering from above near shallow depth */}
      <Blob
        variant="ray"
        depth="shallow"
        className="top-[-180px] right-[4%] h-[580px] w-[300px] md:h-[720px] md:w-[460px]"
      />
      <Blob
        variant="ray"
        depth="shallow"
        className="top-[-120px] right-[24%] h-[460px] w-[200px] opacity-75 md:h-[580px] md:w-[300px]"
      />

      {/* order-1/order-2 put the text above the photo on mobile (where the
          section stacks in a single column) without touching the two-column
          layout, which keeps the original text-left/photo-right order via
          lg:order-none. The stacked layout now holds through lg (not just
          md) - a landscape phone or small tablet is wide enough to trip md,
          but not wide enough for a fixed max-w-xl text column plus a
          flex-1 photo to both get reasonable room; that combination was
          squeezing the photo down to an oddly narrow, over-cropped strip. */}
      <div className="relative z-10 order-1 flex w-full max-w-xl flex-col gap-10 lg:order-none">
        <div className="flex flex-col items-center gap-3 text-center lg:items-start lg:text-left">
          <h2 className="font-switzer text-4xl font-extralight tracking-tight text-white md:text-6xl">
            {heading}
          </h2>
        </div>
        <div className="text-left font-switzer text-body font-light leading-relaxed text-white/70">
          {paragraphs.map((p, i) => (
            <p key={i} className={i < paragraphs.length - 1 ? "mb-4" : ""}>
              {p}
            </p>
          ))}
        </div>
        {/* Hidden through the stacked layout (now up to lg, not just md) -
            the section already ends with the "Book in" CTA in the hero
            above it, and in single-column mode this one just repeated it
            right after the About Us copy. lg:inline-flex brings it back at
            the two-column layout, where that's no longer true. */}
        <BookInButton className="mx-auto hidden w-fit lg:mx-0 lg:inline-flex" />
      </div>

      <div className="order-2 flex w-full flex-1 lg:order-none lg:max-w-[704px]">
        {/* data-fab-avoid: the fixed bottom-right "Book now" pill (see
            FloatingActions) can otherwise land right on top of this photo -
            most noticeable on short/wide viewports like a landscape phone,
            where the section's full height doesn't clear the fixed stack's
            corner the way a taller portrait viewport does. */}
        <button
          type="button"
          data-fab-avoid
          onClick={() => openLightbox([image], 0)}
          className="relative z-10 aspect-[16/10] w-full flex-1 cursor-zoom-in"
          aria-label="View full image"
        >
          <FadeImage
            src={image}
            alt="The Touchdown team together in Dahab"
            sizes="(max-width: 1023px) 92vw, 58vw"
            wrapperClassName="h-full w-full rounded-surface"
            className="h-full w-full object-cover"
            // Vertical crop nudged down (shows more of the lower part) so the
            // people sit higher in the shorter frame; horizontal keeps the
            // Sanity hotspot.
            style={{ objectPosition: `${imagePosition.split(" ")[0]} 100%` }}
          />
        </button>
      </div>
    </section>
  );
}
