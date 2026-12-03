"use client";

import { useState } from "react";
import type { FaqItem } from "@/lib/content";
import Blob from "./Blob";
import Reveal from "./Reveal";

export default function Faq({
  items,
  contactEmail,
}: {
  items: FaqItem[];
  contactEmail: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative flex flex-col items-center gap-10 px-6 py-12 md:px-16 md:py-20 scroll-mt-28"
    >
      {/* Top-left, bled upward into whichever section renders directly
          above (Reviews when siteContent.showReviews is on, Meet Our Team
          when it's off - see app/(site)/page.tsx) - same
          later-section-paints-on-top logic as the other seam blobs on this
          page. overflow-hidden dropped from this section for the same
          reason as the others: it was clipping the blur into a hard line
          right at the boundary. opacity-40 knocks it down from Blob's own
          baked-in 60% alpha (~24% effective). */}
      <Blob
        variant="ray"
        depth="deep"
        className="-top-20 left-[6%] h-[480px] w-[280px] md:h-[600px] md:w-[400px]"
      />
      {/* Whole section now lives inside one defined, centred content
          column (was two unconstrained w-full blocks stretching edge to
          edge across the section's own px-16 padding, which read as
          left-heavy on wide viewports). Header and accordion share this
          same column and the same responsive max-width at every
          breakpoint, so they're never two different layouts stacked
          together. */}
      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-10 md:max-w-4xl lg:grid lg:max-w-6xl lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:items-start lg:gap-20">
        <Reveal className="w-full lg:sticky lg:top-28">
          <div className="flex w-full flex-col items-center gap-3 text-center lg:items-start lg:text-left">
            <h2 className="font-switzer text-3xl font-extralight tracking-tight text-white md:text-5xl">
              FAQ
            </h2>
            <p className="font-switzer text-body font-light leading-relaxed text-white/70">
              Everything you need to know before you dive.
            </p>
            <p className="mt-1 font-switzer text-ui font-light text-white/55">
              Still have questions?{" "}
              <a
                href={`mailto:${contactEmail}`}
                className="text-white/85 underline decoration-white/25 underline-offset-4 transition hover:text-cta hover:decoration-cta"
              >
                {contactEmail}
              </a>
            </p>
          </div>
        </Reveal>

        {/* data-fab-avoid: same floating Book Now/back-to-top overlap issue
            fixed elsewhere (How It Works, Team, footer links) - the fixed
            stack must never sit on top of these rows. */}
        <div data-fab-avoid className="flex w-full flex-col gap-2.5">
          {items.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <Reveal key={faq.question} delay={Math.min(i * 50, 250)}>
                <div
                  className={`rounded-surface transition-colors ${
                    isOpen
                      ? "bg-white/[0.06]"
                      : "bg-white/[0.03] hover:bg-white/[0.05]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
                  >
                    <span className="font-switzer text-body font-normal leading-snug text-white md:text-subhead">
                      {faq.question}
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={`size-4 shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-cta"
                          : "text-white/50 group-hover:text-cta"
                      }`}
                    >
                      <path
                        d="M4 6l4 4 4-4"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  {isOpen && (
                    <div className="flex max-w-[820px] flex-col gap-3 px-5 pb-5 pr-8 md:px-6 md:pb-6 md:pr-12">
                      {faq.highlight?.text && (
                        <p className="font-switzer text-body font-medium leading-relaxed text-white">
                          {faq.highlight.label ? (
                            <span className="font-normal text-cta">
                              {faq.highlight.label}:{" "}
                            </span>
                          ) : null}
                          {faq.highlight.text}
                        </p>
                      )}
                      {faq.answer.map((paragraph, pi) => (
                        <p
                          key={pi}
                          className="font-switzer text-body font-light leading-relaxed text-white/70"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
