"use client";

import Link from "next/link";

interface BrandLogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  markOnly?: boolean;
  tone?: "auto" | "light" | "dark";
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}

export default function BrandLogo({
  href = "/",
  size = "md",
  markOnly = false,
  tone = "auto",
  onClick,
  className = "",
}: BrandLogoProps) {
  const iconPx = size === "lg" ? 44 : size === "sm" ? 28 : 36;
  const iconDims =
    size === "lg"
      ? "h-11 w-11"
      : size === "sm"
        ? "h-7 w-7"
        : "h-9 w-9";

  const textDims =
    size === "lg"
      ? "text-[26px]"
      : size === "sm"
        ? "text-[19px]"
        : "text-[22px]";

  const textTone =
    tone === "light"
      ? "text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
      : tone === "dark"
        ? "text-[#18181B]"
        : "text-[#18181B] dark:text-[#FAF8F6]";

  const markBackdrop =
    tone === "light"
      ? "bg-white/90 shadow-sm ring-1 ring-white/70"
      : "dark:bg-white/95 dark:shadow-[0_2px_10px_rgba(177,151,252,0.22)]";

  const content = (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}
    >
      <span
        className={`relative inline-flex shrink-0 items-center justify-center rounded-2xl p-0.5 transition-transform duration-300 ease-[var(--ease-spring)] group-hover:scale-105 ${iconDims} ${markBackdrop}`}
        style={{ width: iconPx, height: iconPx }}
      >
        <img
          src="/icons/app-mark.png"
          alt="KMegle icon"
          width={iconPx}
          height={iconPx}
          className="h-full w-full object-contain"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </span>
      {!markOnly && (
        <span
          className={`font-extrabold tracking-[-0.035em] leading-none ${textDims} ${textTone}`}
        >
          KMegle
        </span>
      )}
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      onClick={onClick}
      className="group inline-flex items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C3AED]"
    >
      {content}
    </Link>
  );
}
