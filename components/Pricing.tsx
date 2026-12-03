import type { PricingTier } from "@/lib/content";
import Blob from "./Blob";
import BookInButton from "./BookInButton";

// Re-skinned from four boxed white SaaS-style cards into an editorial
// programme catalogue - thin rules dividing each block of information
// (package/duration/price, includes, bonus, quote, CTA) on a transparent
// navy ground, rather than a white rounded box with shadow/hover-lift
// theatrics. Same fields, same four inline tiers, same "Includes" content -
// this is a skin change, not a data change, so it works identically
// whether the tier came from the code fallback or a live Sanity document.
// Shortened description for one tier so it holds to three lines like the
// others. Applied on top of whatever Sanity returns, keyed by tier name.
const QUOTE_OVERRIDE_BY_NAME: Record<string, string> = {
  "ultimate freediver":
    "The most complete freediving experience, for those ready to make it a lifestyle and push their limits.",
};

function PricingCard({ tier, index }: { tier: PricingTier; index: number }) {
  return (
    <div
      // Recommended tier reads through the "Most popular" label, cyan
      // border, and tinted background alone now - no vertical shift.
      // A shift (first a negative margin, then a transform) always moved
      // this one card's box out of sync with something else: a margin
      // shift misaligned its flush-bottom "Book this course" button
      // against the other three; a transform kept the button aligned but
      // left the tinted background shorter than the full-height column
      // divider beside it. Every card now shares identical box geometry,
      // so both line up automatically.
      className={`relative flex h-full w-full flex-col gap-5 rounded-surface p-6 transition-colors duration-200 md:p-7 ${
        tier.popular ? "bg-cta/[0.08]" : "bg-white/[0.03] hover:bg-white/[0.05]"
      }`}
    >
      <div
        className={
          tier.popular
            ? "flex min-h-[22px] items-center justify-start"
            : index >= 2
              ? "hidden items-center justify-start md:flex md:min-h-[22px]"
              : "hidden items-center justify-start lg:flex lg:min-h-[22px]"
        }
      >
        {tier.popular && (
          <span className="font-switzer text-micro font-medium text-cta">
            Most popular
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <p className="font-switzer text-2xl font-medium leading-snug tracking-tight text-white">
          {tier.name}
        </p>
        <div className="flex items-baseline gap-2.5">
          <p className="font-switzer text-[44px] font-light leading-none tracking-tight text-white md:text-[52px]">
            {tier.price}
          </p>
          <span className="font-switzer text-ui font-normal text-white/55">
            / {tier.duration.toLowerCase()}
          </span>
        </div>
      </div>

      <p className="font-switzer text-body font-light leading-relaxed text-white/75 lg:min-h-[76px]">
        {QUOTE_OVERRIDE_BY_NAME[tier.name.trim().toLowerCase()] ?? tier.quote}
      </p>

      <div className="flex flex-col gap-2.5 pt-1">
        <p className="font-switzer text-meta font-medium text-cta">
          Includes
        </p>
        <ul className="flex flex-col gap-2">
          {tier.features.map((f) => (
            <li
              key={f.label}
              className="flex items-baseline gap-2.5 font-switzer text-body font-light leading-relaxed text-white/85"
            >
              <span className="font-switzer text-body font-semibold tabular-nums text-white">{String(f.count).replace(/^0+(?=\d)/, "")}</span>
              <span>{f.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {(tier.bonus || tier.goodFor) && (
        <div className="mt-auto pt-2 lg:min-h-[4.5rem]">
          <p className="font-switzer text-meta font-medium text-cta">
            {tier.bonus ? "Bonus" : "Good for"}
          </p>
          <p className="mt-1 font-switzer text-body font-light leading-relaxed text-white/75">
            {tier.bonus ?? tier.goodFor}
          </p>
        </div>
      )}

      {/* Site-wide CTA copy/size unified to one "Book your dive" button
          (see BookInButton) - the per-tier aria-label keeps four adjacent,
          visually-identical buttons distinguishable for screen-reader and
          keyboard users, without reintroducing four different visible
          labels. */}
      {/* Recommended tier's button carries the same shadow-cta/40 glow the
          base button only shows on hover (see BookInButton) as its resting
          state - the "start here" signal used to live only in the small
          "Most popular" label at the top of the card, easy to have already
          scrolled past by the time a comparing eye reaches the CTA row.
          Same button, same copy, same size - just quietly brighter. */}
      <BookInButton
        plan={`${tier.name} \u2014 ${tier.duration} \u2014 ${tier.price}`}
        data-fab-avoid
        aria-label={`Book your dive — ${tier.name}`}
        className={`w-full ${tier.bonus || tier.goodFor ? "" : "mt-auto"} ${
          tier.popular
            ? ""
            : "!bg-white/[0.08] !font-medium !text-white hover:!bg-white/[0.14] hover:!text-white"
        }`}
      >
        Choose this course
      </BookInButton>
    </div>
  );
}

export default function Pricing({
  tiers,
  kicker,
  contactEmail,
}: {
  tiers: PricingTier[];
  kicker: string;
  contactEmail: string;
}) {
  return (
    // One of the page's three strongest information moments (with Hero and
    // How It Works) - py stays bumped up so it reads as a bigger beat than
    // the supporting sections around it. Bottom padding is deliberately
    // larger than top (pb-32/md:pb-40 vs pt-24/md:pt-28) - a bigger,
    // intentional pause before the next section instead of the cards
    // feeling attached to it. overflow-hidden removed (was clipping card
    // content, e.g. the "Most popular" card's elevated -mt-4/pb-11) - the
    // Blob glow is small and mid-section, so it doesn't need the section to
    // clip in order to stay contained.
    <section
      id="prices"
      className="relative flex flex-col items-center gap-6 px-6 py-[40px] md:gap-8 md:px-16 md:pt-[40px] md:pb-[40px] lg:gap-20 lg:pt-28 lg:pb-40 scroll-mt-28"
    >
      {/* One contained diagonal ray behind the recommended plan (3rd of 4 columns). */}
      <Blob
        variant="ray"
        depth="mid"
        className="left-[56%] -top-24 h-[560px] w-[320px] -translate-x-1/2 md:h-[700px] md:w-[460px]"
      />
      <div>
        <div className="relative z-10 flex flex-col items-center gap-10 text-center">
          <h2 className="font-switzer text-4xl font-extralight tracking-tight text-white md:text-6xl">
            Pricing
          </h2>
          {/* Mobile hint that there's more than one screen's worth of cards -
              the carousel below has no visible edge of the next card peeking
              in once you're mid-scroll, so this is the one place that tells
              the user to keep swiping. Was a separate <p> outside this div,
              pulled up under the heading with a negative margin sized to
              cancel out the section's own gap - fragile, it broke every time
              that gap value changed. Living inside the same gap-10 column as
              the heading now, same heading-to-paragraph spacing pattern
              Dry Day Schedule and every other section on the page use. */}
          <p className="font-switzer text-micro font-normal text-white/45 md:hidden">
            Swipe to compare →
          </p>
        </div>
      </div>
      {/* Mobile: a horizontal snap-scroll carousel (one discrete card at a
          time, matching the Reviews scroller's pattern) instead of four
          full-height blocks stacked top to bottom - every package still
          shows its full Includes/Bonus/CTA, just one swipe away from the
          next rather than a long scroll away. Desktop keeps the grid: items
          -start removed (was preventing the cards from stretching to match
          row height) so the grid's default stretch behavior, plus h-full on
          both the Reveal wrapper and the card itself, makes every card in a
          row exactly as tall as its tallest sibling. A thin shared divider
          column-to-column (divide-x) reinforces the "programme catalogue"
          feel now that the cards no longer carry their own boxed
          border/shadow. */}
      {/* mt-4 (mobile only) is extra space on top of the section's own
          gap-6, just for this one gap between the swipe hint and the cards
          - kept off md/lg so it doesn't touch the desktop/tablet grid, and
          separate from the section gap so it doesn't also reopen the gap
          below the cards, which was intentionally tightened. */}
      <div className="relative z-10 mt-4 flex w-full items-stretch gap-4 overflow-x-auto px-1 pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/10">
        {tiers.map((tier, i) => (
          <div
            key={tier.name}
            className="flex w-[78%] shrink-0 snap-start sm:w-[360px] md:h-full md:w-auto md:shrink lg:snap-align-none"
          >
            <PricingCard tier={tier} index={i} />
          </div>
        ))}
      </div>
      {/* Now a real mailto link (was plain text) - visually secondary to
          the per-card "Book this course" CTAs above, but clearly clickable:
          cyan accent on the actionable half of the sentence, an underline
          that animates in on hover, and an arrow, without becoming a
          second button competing with the cards. */}
      <div className="relative z-10">
        <a
          href={`mailto:${contactEmail}?subject=${encodeURIComponent("Custom training inquiry")}`}
          className="group/custom inline-flex flex-wrap items-center justify-center gap-x-2 text-center font-switzer text-body font-light text-white/70 transition hover:text-white"
        >
          <span>Looking for something different?</span>
          <span className="inline-flex items-center gap-1.5 font-medium text-cta underline decoration-cta/40 underline-offset-4 transition group-hover/custom:decoration-cta">
            Custom training is available on request
          </span>
        </a>
      </div>
    </section>
  );
}
