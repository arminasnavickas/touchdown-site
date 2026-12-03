// Single source of truth for CTA and card-button geometry across server and
// client components (exact same font size, weight, padding, and pill radius).

export const CTA_SHAPE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-center font-switzer text-ui font-medium leading-none transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquatic";

export const PRIMARY_CTA_CLASSES =
  `${CTA_SHAPE_CLASSES} bg-cta font-semibold text-dark-ocean-blue hover:bg-aquatic hover:text-dark-ocean-blue`;

export const CARD_ACTION_CLASSES =
  "inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-white/[0.06] px-4 py-2 font-switzer text-meta font-normal leading-none text-white/75 transition hover:bg-white/[0.12] hover:text-cta focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aquatic";
