"use client";

import { useState } from "react";
import FadeImage from "./FadeImage";
import { useLightbox } from "./LightboxContext";
import ArticleModal from "./ArticleModal";
import Reveal from "./Reveal";
import type { HowItWorksStep } from "@/lib/content";
import { CARD_ACTION_CLASSES } from "@/lib/buttonStyles";

// Rewritten from four equal photo cards into a single numbered progression -
// this is one of the page's three strongest moments, and "four cards in a
// row" is the same generic pattern the rest of the page uses (heading over
// photo over paragraph over button). A horizontal rail threads all four
// steps into one continuous line so the section reads as "we build
// progression" at a glance, before a single word of copy is read, rather
// than four separate, unrelated stops.
// Image containers use a consistent 5:4 ratio matching the 900x738 (1.22:1)
// source photos; on md+ the progressive column widths (21fr -> 29.5fr) cause
// both width and height to step up together from 01 -> 04. Numbers and the
// rail stay a fixed size so the connecting line across the top never breaks.
const TITLE_SIZE_BY_INDEX = ["text-2xl md:text-3xl", "text-2xl md:text-3xl", "text-2xl md:text-3xl", "text-2xl md:text-3xl"];
// Desktop-only crop nudges so the default center-crop doesn't cut off
// people's heads in these particular photos. md: prefix keeps mobile on
// the original center crop untouched. Lower Y% reveals more of the top
// of the source photo (fixes heads cut off at the top); higher Y%
// reveals more of the bottom.
//
// Steps can now also carry a crop/focal point set in Sanity Studio
// (step.imagePosition, from the photo field's hotspot). That's used
// whenever an index has no entry here (an inline style, so it would
// otherwise always beat a Tailwind class regardless of the md: prefix) -
// this array still wins when it has a value for that index.
const OBJECT_POSITION_BY_INDEX = ["object-[center_35%]", "object-[center_25%]", "object-[center_75%]", "object-[center_25%]"];

function ProgressionStep({
  index,
  title,
  image,
  imagePosition,
  paragraphs,
  onReadMore,
}: HowItWorksStep & { index: number; onReadMore: () => void }) {
  const { openLightbox } = useLightbox();
  const number = String(index + 1).padStart(2, "0");
  return (
    // Mobile is a real vertical sequence - a numbered timeline row (number
    // left, content right), not the desktop's four-abreast layout stacked
    // into a 2x2 grid. md: switches back to the column layout the rail sits
    // on top of.
    <div className="relative flex flex-row gap-4 md:flex-1 md:flex-col md:gap-5">
      {/* The number IS the step marker - large, thin - not a small index
          label sitting above a dominant photo like the old card. On mobile
          it leads its own row with a short stem running down toward the
          content, echoing the desktop rail's dot-on-a-line language rotated
          into a vertical sequence. A filled dot sits on the rail directly
          under it on desktop so the four numbers read as beads threaded on
          one line. */}
      <div className="relative flex w-12 shrink-0 flex-col items-center md:h-[70px] md:w-full md:flex-row md:items-center md:gap-4">
        <span className="font-switzer text-4xl font-thin leading-none text-cta md:text-5xl md:text-[68px]">
          {number}
        </span>
        {index < 3 && (
          <>
            <span aria-hidden className="mt-2 w-px flex-1 bg-gradient-to-b from-cta/30 to-cta/0 md:hidden" />
            <span aria-hidden className="hidden h-px flex-1 bg-gradient-to-r from-cta/35 to-cta/10 md:block" />
          </>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 pb-2 md:gap-5 md:pb-0">
        <p className={`font-switzer font-medium leading-none tracking-tight text-white ${TITLE_SIZE_BY_INDEX[index]}`}>
          {title}
        </p>

        <button
          type="button"
          onClick={() => openLightbox([image], 0)}
          className="group relative aspect-[5/4] w-full cursor-zoom-in overflow-hidden rounded-surface"
          aria-label="View full image"
        >
          <FadeImage
            src={image}
            alt={title}
            sizes="(max-width: 767px) 78vw, 26vw"
            wrapperClassName="h-full w-full"
            className={`h-full w-full object-cover ${OBJECT_POSITION_BY_INDEX[index]} transition-transform duration-500 ease-out group-hover:scale-105`}
            style={
              OBJECT_POSITION_BY_INDEX[index]
                ? undefined
                : { objectPosition: imagePosition ?? "50% 50%" }
            }
          />
        </button>

        <p className="line-clamp-3 font-switzer text-body font-light leading-relaxed text-white/70">
          {paragraphs[0]}
        </p>

        <button
          type="button"
          onClick={onReadMore}
          data-fab-avoid
          className={`${CARD_ACTION_CLASSES} mt-auto self-end`}
        >
          Read more
        </button>
      </div>
    </div>
  );
}

export default function HowItWorks({
  heading = "How it works",
  subtitle = "Learn the fundamentals. Practice with guidance. Progress with confidence.",
  steps,
}: {
  heading?: string;
  subtitle?: string;
  steps: HowItWorksStep[];
}) {
  const [openStep, setOpenStep] = useState<number | null>(null);

  return (
    // One of the page's three strongest information moments (with Hero and
    // Pricing) - py stays bumped up from the site's flat py-20 default so
    // it reads as a bigger beat than the supporting sections around it.
    <section
      id="courses"
      className="relative flex flex-col items-center gap-10 overflow-hidden px-6 py-12 md:gap-14 md:px-16 md:py-24 scroll-mt-28"
    >
      {/* Glow removed - the numbered rail and photography carry this
          section on their own; the page's three deliberate glow moments are
          now Hero, Pricing, and the final CTA in the footer only. */}
      {/* Centered masthead, sitting above the full 4-column grid (was
          left-aligned) - the heading now reads as centered over the whole
          progression rather than over just the first column. The four
          steps below stay left-aligned internally; only this block moves. */}
      <Reveal className="w-full">
        <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center gap-3 text-center">
          <h2 className="font-switzer text-4xl font-extralight tracking-tight text-white md:text-6xl">
            {heading}
          </h2>
          <p className="font-switzer text-body font-light leading-relaxed text-white/70">
            {subtitle}
          </p>
        </div>
      </Reveal>
      {/* Mobile: a single column, true vertical sequence (was a 2x2 grid -
          the desktop layout stacked, not a real mobile composition).
          Desktop: column widths widen step by step, paired with each step's
          own growing image/title, so the sequence reads as a genuine
          escalation left to right, not four equal boxes. */}
      <div className="relative z-10 flex w-full flex-col gap-10 md:grid md:grid-cols-[21fr_23.5fr_26fr_29.5fr] md:gap-x-5 md:gap-y-0 lg:gap-x-8">
        {steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 100} className="relative flex">
            <ProgressionStep {...step} index={i} onReadMore={() => setOpenStep(i)} />
          </Reveal>
        ))}
      </div>

      {openStep !== null && (
        <ArticleModal
          content={{
            title: steps[openStep].title,
            image: steps[openStep].image,
            imagePositionClassName: OBJECT_POSITION_BY_INDEX[openStep],
            imagePosition: steps[openStep].imagePosition,
            // Only the short intro paragraph - the old second paragraph's
            // information now lives in learnPoints below, restructured into
            // something scannable instead of one more wall of text.
            paragraphs: [steps[openStep].paragraphs[0]],
            learnPoints: steps[openStep].learnPoints,
            ctaLabel: "Book your training",
            ctaHref: "#schedule",
          }}
          currentIndex={openStep}
          total={steps.length}
          onClose={() => setOpenStep(null)}
          onPrev={() => setOpenStep((steps.length + openStep - 1) % steps.length)}
          onNext={() => setOpenStep((openStep + 1) % steps.length)}
        />
      )}
    </section>
  );
}
