import type { CSSProperties } from "react";

type BlobVariant = "glow" | "ray";
type BlobDepth = "shallow" | "mid" | "deep";

const GLOW_GRADIENT_BY_DEPTH: Record<BlobDepth, string> = {
  shallow:
    "radial-gradient(ellipse 68% 62% at 50% 50%, rgba(120, 224, 246, 0.34) 0%, rgba(76, 198, 232, 0.20) 22%, rgba(36, 154, 208, 0.085) 45%, rgba(18, 123, 181, 0.022) 63%, rgba(18, 123, 181, 0) 76%)",
  mid:
    "radial-gradient(ellipse 68% 62% at 50% 50%, rgba(56, 184, 234, 0.28) 0%, rgba(32, 148, 206, 0.16) 24%, rgba(18, 123, 181, 0.065) 47%, rgba(12, 86, 138, 0.016) 64%, rgba(12, 86, 138, 0) 76%)",
  deep:
    "radial-gradient(ellipse 68% 62% at 50% 50%, rgba(38, 158, 218, 0.25) 0%, rgba(20, 126, 184, 0.13) 24%, rgba(14, 92, 146, 0.05) 48%, rgba(8, 60, 102, 0.012) 65%, rgba(8, 60, 102, 0) 76%)",
};

const RAY_BY_DEPTH: Record<
  BlobDepth,
  {
    blurClass: string;
    wide: string;
    core: string;
    filament: string;
    wideClass: string;
    coreClass: string;
    filamentClass: string;
  }
> = {
  shallow: {
    blurClass: "blur-[10px] md:blur-[16px]",
    wide: "rgba(110, 218, 244, 0.20)",
    core: "rgba(154, 236, 252, 0.24)",
    filament: "rgba(101, 206, 230, 0.16)",
    wideClass: "left-[12%] w-[74%]",
    coreClass: "left-[26%] w-[26%] rotate-[3deg]",
    filamentClass: "left-[48%] w-[20%] -rotate-[3deg]",
  },
  mid: {
    blurClass: "blur-[24px] md:blur-[36px]",
    wide: "rgba(42, 162, 214, 0.15)",
    core: "rgba(74, 188, 232, 0.17)",
    filament: "rgba(30, 140, 198, 0.11)",
    wideClass: "left-[6%] w-[86%]",
    coreClass: "left-[20%] w-[42%] rotate-[4deg]",
    filamentClass: "left-[44%] w-[30%] -rotate-[4deg]",
  },
  deep: {
    blurClass: "blur-[44px] md:blur-[64px]",
    wide: "rgba(18, 123, 181, 0.10)",
    core: "rgba(28, 146, 206, 0.11)",
    filament: "rgba(14, 96, 152, 0.07)",
    wideClass: "left-[4%] w-[92%]",
    coreClass: "left-[22%] w-[56%]",
    filamentClass: "left-[36%] w-[44%]",
  },
};

const RAY_MASK_STYLE: CSSProperties = {
  maskImage:
    "linear-gradient(to bottom, transparent 0%, black 18%, black 52%, transparent 98%)",
  WebkitMaskImage:
    "linear-gradient(to bottom, transparent 0%, black 18%, black 52%, transparent 98%)",
};

/**
 * Underwater light accents that mirror diving depth: crisp angled surface
 * sun shafts ("shallow") that broaden and scatter ("mid") before dissolving
 * into soft pelagic ambient light ("deep") along the same sun vector.
 */
export default function Blob({
  className,
  variant = "glow",
  depth = "shallow",
}: {
  className?: string;
  variant?: BlobVariant;
  depth?: BlobDepth;
}) {
  if (variant === "ray") {
    const ray = RAY_BY_DEPTH[depth];
    return (
      <div
        aria-hidden
        className={`pointer-events-none absolute z-0 -rotate-[32deg] ${ray.blurClass} ${className ?? ""}`}
        style={RAY_MASK_STYLE}
      >
        <div
          className={`absolute inset-y-0 ${ray.wideClass}`}
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${ray.wide} 50%, transparent 100%)`,
          }}
        />
        <div
          className={`absolute inset-y-0 ${ray.coreClass}`}
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${ray.core} 50%, transparent 100%)`,
          }}
        />
        <div
          className={`absolute inset-y-0 ${ray.filamentClass}`}
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${ray.filament} 50%, transparent 100%)`,
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute z-0 ${className ?? ""}`}
      style={{ background: GLOW_GRADIENT_BY_DEPTH[depth] }}
    />
  );
}

