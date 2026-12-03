"use client";

import { useEffect, useRef, useState } from "react";
import Blob from "./Blob";
import FadeImage from "./FadeImage";
import ArticleModal from "./ArticleModal";
import type { Review } from "@/lib/content";
import { CARD_ACTION_CLASSES } from "@/lib/buttonStyles";

// Was a bare "#FBBF24" typed twice below with no traceable source - now
// named after the same rating-star token added to tailwind.config.ts. SVG
// fill/stroke attributes can't consume a Tailwind class directly, so the
// token's value is mirrored here as a plain constant rather than left as
// two disconnected inline hexes; the config comment explains why an
// off-palette amber is the deliberate choice for a star rating rather than
// reusing cta/aquatic.
const RATING_STAR_COLOR = "#FBBF24";

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      className="size-4"
      fill={filled ? RATING_STAR_COLOR : "none"}
      stroke={filled ? RATING_STAR_COLOR : "rgba(255,255,255,0.35)"}
      strokeWidth="1"
    >
      <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.2 1 5.9L10 15l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8L10 1.5Z" />
    </svg>
  );
}

function StarRating({ rating }: { rating: string }) {
  const filledCount = Math.round(parseFloat(rating) || 5);
  return (
    <div className="flex gap-0.5 self-start">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon key={i} filled={i < filledCount} />
      ))}
    </div>
  );
}

function ReviewCard({
  review,
  index,
  onOpen,
}: {
  review: Review;
  index: number;
  onOpen: (index: number) => void;
}) {
  const [overflows, setOverflows] = useState(false);
  const quoteRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = quoteRef.current;
    if (!el) return;
    setOverflows(el.scrollHeight > el.clientHeight + 1);
  }, [review.quote]);

  return (
    // Reviewer-led, not quote-led: the byline (photo/name/role/rating) now
    // opens the card with a divider underneath, and the quote follows below
    // it - reads as "who said it" before "what they said", closer to a
    // standard testimonial card than the earlier magazine pull-quote
    // treatment. Card's own styling (flat shadow-sm, rounded-lg, gradient
    // background, dimensions) is unchanged - only the internal order moved.
    // Deliberately the one light/white-background card type on the page -
    // every other card (pricing, schedule, facility, team) stays dark-on-
    // navy. Kept intentionally: bright "paper" cards read as real, camera-
    // roll testimonials rather than another dark UI surface, a common and
    // legible convention for reviews specifically - the rest of the site's
    // dark system isn't broken so much as this one section is doing a
    // different, self-contained job (quoting someone else's words, not
    // presenting the brand's own content).
    <div
      onClick={overflows ? () => onOpen(index) : undefined}
      className={`flex h-full w-full flex-col gap-4 rounded-surface bg-white/[0.04] p-6 transition-colors duration-200 ${
        overflows ? "cursor-pointer hover:bg-white/[0.07]" : ""
      }`}
    >
      <div className="flex items-center gap-3.5">
        <FadeImage
          src={review.image}
          alt={review.name}
          sizes="64px"
          srcWidths={[96, 192]}
          wrapperClassName="size-14 shrink-0 rounded-full"
          className="h-full w-full object-cover"
          style={{ objectPosition: review.imagePosition ?? "50% 50%" }}
        />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <p className="truncate font-switzer text-subhead font-normal leading-tight text-white">
            {review.name}
          </p>
          <p className="min-h-[18px] truncate font-switzer text-meta leading-snug text-white/60">
            {review.role ?? ""}
          </p>
          <div className="mt-1">
            <StarRating rating={review.rating} />
          </div>
        </div>
      </div>
      <p
        ref={quoteRef}
        className="line-clamp-6 font-switzer text-body font-light leading-relaxed text-white/80"
      >
        {review.quote}
      </p>
      {overflows && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen(index);
          }}
          className={`${CARD_ACTION_CLASSES} mt-auto self-end`}
        >
          Read more
        </button>
      )}
    </div>
  );
}

export default function Reviews({
  reviews,
  subtitle,
}: {
  reviews: Review[];
  subtitle: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, startScrollLeft: 0, moved: false, active: false, pointerId: 0 });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const onPointerDown = (e: React.PointerEvent) => {
    // Mouse only - click-and-drag scrolling is a desktop affordance (no
    // native way to grab-scroll with a mouse). Touch/pen pointers skip this
    // entirely and fall through to the browser's own native touch scrolling
    // on the overflow-x-auto element below.
    if (e.pointerType !== "mouse") return;
    const el = scrollerRef.current;
    if (!el) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    dragState.current = { startX: e.clientX, startScrollLeft: el.scrollLeft, moved: false, active: true, pointerId: e.pointerId };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragState.current.active) return;
    const el = scrollerRef.current;
    if (!el) return;
    const delta = e.clientX - dragState.current.startX;
    if (!dragState.current.moved && Math.abs(delta) > 4) {
      dragState.current.moved = true;
      setIsDragging(true);
      el.setPointerCapture(dragState.current.pointerId);
    }
    if (dragState.current.moved) {
      el.scrollLeft = dragState.current.startScrollLeft - delta;
    }
  };

  const endDrag = () => {
    dragState.current.active = false;
    setIsDragging(false);
  };

  return (
    <section
      id="reviews"
      className="relative flex flex-col items-center gap-12 overflow-x-clip pb-[32px] pt-[64px] md:pb-[80px] md:pt-[96px] md:gap-20 scroll-mt-28"
    >
      <Blob
        variant="ray"
        depth="deep"
        className="-top-24 right-[8%] h-[480px] w-[280px] md:h-[600px] md:w-[420px]"
      />
      <div>
        <div className="relative z-10 flex flex-col items-center gap-4 px-6 text-center md:px-16">
          <h2 className="font-switzer text-4xl font-extralight tracking-tight text-white md:text-6xl">
            Reviews
          </h2>
          <p className="font-switzer text-body font-light leading-relaxed text-white/70">
            {subtitle}
          </p>
        </div>
      </div>

      <div className="relative z-10 w-full">
        <div
          ref={scrollerRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={(e) => {
            if (dragState.current.moved) {
              e.stopPropagation();
              e.preventDefault();
              dragState.current.moved = false;
            }
          }}
          className={`flex w-full gap-6 overflow-x-auto px-6 pb-4 md:px-16 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab snap-x snap-mandatory"
          }`}
        >
          {reviews.map((review, i) => (
            <div
              key={`${review.name}-${i}`}
              className="flex w-[85%] shrink-0 snap-start sm:w-[380px]"
            >
              <ReviewCard review={review} index={i} onOpen={setOpenIndex} />
            </div>
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <ArticleModal
          content={{
            title: reviews[openIndex].name,
            kicker: reviews[openIndex].role ?? undefined,
            avatar: reviews[openIndex].image,
            avatarPosition: reviews[openIndex].imagePosition,
            rating: reviews[openIndex].rating,
            paragraphs: [reviews[openIndex].quote],
          }}
          currentIndex={openIndex}
          total={reviews.length}
          onClose={() => setOpenIndex(null)}
          onPrev={() => setOpenIndex((reviews.length + openIndex - 1) % reviews.length)}
          onNext={() => setOpenIndex((openIndex + 1) % reviews.length)}
        />
      )}
    </section>
  );
}
