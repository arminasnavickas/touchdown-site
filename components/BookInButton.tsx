"use client";

import { useBooking } from "./BookingContext";
import { PRIMARY_CTA_CLASSES } from "@/lib/buttonStyles";

// Single source of truth for the site's primary booking CTA — one padding
// scale, typography, and corner token across every call site.
export default function BookInButton({
  className = "",
  plan,
  children,
  ...rest
}: {
  className?: string;
  plan?: string;
  children?: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { openBooking } = useBooking();

  return (
    <button
      type="button"
      onClick={() => openBooking(plan)}
      className={`${PRIMARY_CTA_CLASSES} ${className}`.trim()}
      {...rest}
    >
      {children ?? (
        <>
          Book your dive
        </>
      )}
    </button>
  );
}
