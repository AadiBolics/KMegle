"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";
import { useTheme } from "../context/themeContext";
import { useAuth } from "../context/authContext";

export default function TopNav() {
  const pathname = usePathname();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Home", href: "/", active: pathname === "/" },
    { label: "About Us", href: "/policies", active: pathname === "/policies" },
    {
      label: "FAQ",
      href: "/policies#faq",
      active: false,
    },
    ...(user
      ? [
          {
            label: "Settings",
            href: "/settings",
            active: pathname.startsWith("/settings"),
          },
        ]
      : []),
  ];

  return (
    <header className="relative z-30 w-full">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-4 sm:px-8">
        <BrandLogo size="md" />

        {/* Desktop Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-white/60 dark:bg-white/5 p-1 border border-[#E6E1DC]/80 dark:border-white/10 backdrop-blur-md shadow-[0_2px_12px_rgba(24,24,27,0.04)]"
        >
          {links.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`liquid-btn rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                item.active
                  ? "bg-[#EFECE8] dark:bg-white/15 text-[#18181B] dark:text-white shadow-xs"
                  : "text-[#52525B] dark:text-[#A1A0B3] hover:text-[#18181B] dark:hover:text-white hover:bg-[#EFECE8]/60 dark:hover:bg-white/8"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={`Use ${isDarkMode ? "light" : "dark"} theme`}
            title={`Use ${isDarkMode ? "light" : "dark"} theme`}
            className="liquid-icon-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4CFC9] dark:border-white/20 bg-white/80 dark:bg-white/10 text-[#18181B] dark:text-[#FAF8F6] backdrop-blur-md shadow-xs cursor-pointer"
          >
            {isDarkMode ? (
              <svg
                className="h-4.5 w-4.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg
                className="h-4.5 w-4.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="md:hidden liquid-icon-btn inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D4CFC9] dark:border-white/20 bg-white/80 dark:bg-white/10 text-[#18181B] dark:text-[#FAF8F6] backdrop-blur-md shadow-xs cursor-pointer"
          >
            <svg
              className="h-4.5 w-4.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden animate-modal-liquid mx-4 mb-2 rounded-3xl glass-panel p-3">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-2xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  item.active
                    ? "bg-[#EFECE8] dark:bg-white/15 text-[#18181B] dark:text-white"
                    : "text-[#52525B] dark:text-[#A1A0B3] hover:bg-black/5 dark:hover:bg-white/10"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
