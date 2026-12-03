"use client";

import FadeImage from "./FadeImage";
import { useLightbox } from "./LightboxContext";

export type ScheduleCardData = {
  title: string;
  image: string;
  imagePosition?: string;
  copy: string;
  time?: string;
  // Short action word shown beside the time ("07:00 · Pick-up"). Optional so
  // content without it renders cleanly with just the time.
  badge?: string;
};

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-[14px] w-[14px] shrink-0">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function ScheduleCard({
  index,
  title,
  image,
  imagePosition,
  copy,
  time = "07:00 – 10:00",
  images,
}: ScheduleCardData & { index: number; images?: string[] }) {
  const { openLightbox } = useLightbox();
  const formattedTime = time.replace(/\s-\s/g, " – ");
  const galleryImages = images && images.length > 0 ? images : [image];

  return (
    <article className="flex h-full w-full flex-col gap-4">
      <button
        type="button"
        onClick={() => openLightbox(galleryImages, images ? index : 0)}
        className="group relative aspect-[16/9] w-full cursor-zoom-in overflow-hidden rounded-surface bg-dark-ocean-blue"
        aria-label={`View ${title} image full size`}
      >
        <FadeImage
          src={image}
          alt={title}
          sizes="(max-width: 767px) 92vw, 45vw"
          wrapperClassName="h-full w-full"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          style={{ objectPosition: imagePosition ?? "50% 50%" }}
        />
        <div className="pointer-events-none absolute inset-0 bg-dark-ocean-blue/0 transition-colors duration-300 group-hover:bg-dark-ocean-blue/20" />
      </button>

      <div className="flex flex-1 flex-col gap-2.5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <h3 className="font-switzer text-2xl font-medium tracking-tight text-white md:text-3xl">
            {title}
          </h3>
          <div className="inline-flex items-center gap-1.5 font-switzer text-meta font-medium leading-none text-white/75 tabular-nums md:text-ui">
            <ClockIcon />
            <span>{formattedTime}</span>
          </div>
        </div>
        <p className="font-switzer text-body font-light leading-relaxed text-white/70">
          {copy}
        </p>
      </div>
    </article>
  );
}
