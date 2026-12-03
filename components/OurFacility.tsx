"use client";

import { useState } from "react";
import Blob from "./Blob";
import FadeImage from "./FadeImage";
import { useLightbox } from "./LightboxContext";
import type { SitePhoto } from "@/lib/content";

// New section sitting between About Us and How It Works - the Blue Hole
// location and on-land amenities copy Francesca sent over. Matches the same
// centered eyebrow/heading/paragraph masthead pattern used by Team, Reviews,
// and FAQ (rather than About Us's own two-column photo layout). Heading,
// copy, and photos all come from Sanity (siteContent.facilityHeading/
// facilityCopy + the facilityPhoto document type) with hardcoded fallbacks,
// same pattern as the rest of the site - only the "The facility" eyebrow
// stays fixed here, matching how WhoWeAre's "About us" eyebrow is fixed too.

export default function OurFacility({
  heading,
  copy,
  images,
}: {
  heading: string;
  copy: string;
  images: SitePhoto[];
}) {
  const { openLightbox } = useLightbox();
  const urls = images.map((image) => image.url);
  const paragraphs = copy.split("\n").filter(Boolean);
  // Which photo is showing large up top - starts on the first image, moves
  // when a thumbnail below is clicked. Kept as plain index state rather
  // than tracking the src itself so it stays valid even if `images`
  // changes shape (e.g. a Sanity edit reorders the set).
  const [selected, setSelected] = useState(0);
  const count = images.length;
  const goPrev = () => setSelected((i) => (i - 1 + count) % count);
  const goNext = () => setSelected((i) => (i + 1) % count);
  const onArrowKeys = (e: React.KeyboardEvent) => {
    if (count < 2) return;
    if (e.key === "ArrowLeft") goPrev();
    if (e.key === "ArrowRight") goNext();
  };

  return (
    <section
      id="facility"
      className="relative flex flex-col items-center gap-10 px-6 py-[40px] md:px-16 md:py-16 scroll-mt-28"
    >
      {/* Shallow diagonal light beam entering above the training facility */}
      <Blob
        variant="ray"
        depth="shallow"
        className="top-[-180px] left-[2%] h-[520px] w-[280px] md:h-[640px] md:w-[420px]"
      />
      {/* Three column layout on desktop: feature photo, a column of
          thumbnails as tall as the photo, then the label, heading and copy.
          On mobile it stacks as heading, photo, thumbnail row, copy. */}
      <div className="relative z-10 flex w-full flex-col gap-4 md:gap-0">
        <h2 className="font-switzer text-4xl font-extralight tracking-tight text-white md:hidden">
          {heading}
        </h2>

        {images.length > 0 && (
          <div
            className="mt-6 grid grid-cols-1 gap-6 md:mt-0 md:grid-cols-[minmax(0,1fr)_minmax(0,min(40rem,44vw))] md:items-center md:gap-x-10 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-x-16"
            onKeyDown={onArrowKeys}
          >
            <div className="flex w-full flex-col gap-2.5 md:gap-3">
              <button
                type="button"
                onClick={() => openLightbox(urls, selected)}
                aria-label={`View facility photo ${selected + 1} of ${count}, full size`}
                className="group relative aspect-[3/2] w-full cursor-zoom-in overflow-hidden rounded-surface bg-dark-ocean-blue"
              >
                <FadeImage
                  key={images[selected].url}
                  src={images[selected].url}
                  alt={`Touchdown Freediving's training facility in Dahab, photo ${selected + 1} of ${count}`}
                  sizes="(max-width: 767px) 92vw, 52vw"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  style={{ objectPosition: images[selected].position }}
                />
                <div className="pointer-events-none absolute inset-0 bg-dark-ocean-blue/0 transition-colors duration-300 group-hover:bg-dark-ocean-blue/20" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-3 right-3 flex size-8 items-center justify-center rounded-full bg-dark-ocean-blue/75 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-4">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>

              {count > 1 && (
                <div className="flex w-full gap-2 md:gap-3">
                  {images.map((photo, i) => (
                    <button
                      key={`${i}-${photo.url}`}
                      type="button"
                      onClick={() => setSelected(i)}
                      aria-label={`Show facility photo ${i + 1} of ${count}`}
                      aria-pressed={i === selected}
                      className={`relative aspect-[3/2] flex-1 overflow-hidden rounded-control transition duration-200 ${
                        i === selected
                          ? "ring-2 ring-inset ring-cta shadow-[0_0_16px_rgba(0,191,255,0.45)]"
                          : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      <FadeImage
                        src={photo.url}
                        alt={`Touchdown Freediving facility, thumbnail ${i + 1} of ${count}`}
                        sizes="(max-width: 767px) 20vw, 12vw"
                        srcWidths={[160, 320, 480]}
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover"
                        style={{ objectPosition: photo.position }}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-5 md:gap-6">
              <h2 className="hidden font-switzer text-4xl font-extralight tracking-tight text-white md:block md:text-6xl">
                {heading}
              </h2>
              <div className="flex flex-col gap-4 text-left font-switzer text-body font-light leading-relaxed text-white/70">
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
