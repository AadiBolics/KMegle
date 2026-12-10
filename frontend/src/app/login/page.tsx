"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/authContext";
import TopNav from "../../components/TopNav";
import {
  AvatarNeckHeadphonesBoy,
  AvatarRoundGlassesGirl,
  SparkleBurst,
} from "../../components/CampusAvatars";

function GoogleGlyph() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 5c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0 7.31 0 3.25 2.69 1.27 6.61l3.68 2.85C5.82 6.86 8.66 5 12 5z"
      />
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.71 2.88c2.17-2 3.71-4.95 3.71-8.7z"
      />
      <path
        fill="#FBBC05"
        d="M4.95 14.54A7.19 7.19 0 0 1 4.58 12c0-.88.15-1.74.37-2.54L1.27 6.61A11.98 11.98 0 0 0 0 12c0 1.94.46 3.77 1.27 5.39l3.68-2.85z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.71-2.88c-1.08.72-2.45 1.16-4.22 1.16-3.34 0-6.18-1.86-7.05-4.46l-3.68 2.85C3.25 21.31 7.31 24 12 24z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const { user, loading, login } = useAuth();
  const router = useRouter();

  const [error, setError] = useState("");
  const [loggingIn, setLoggingIn] = useState<"google" | "college" | null>(null);

  useEffect(() => {
    if (!loading && user) {
      router.replace("/chat");
    }
  }, [user, loading, router]);

  const handleLogin = async (kind: "google" | "college") => {
    if (loggingIn) return;

    setError("");
    setLoggingIn(kind);

    try {
      await login();
    } catch (err) {
      console.error("Login error:", err);

      const code =
        err instanceof Object && "code" in err
          ? (err as { code?: string }).code
          : undefined;

      if (code === "auth/popup-closed-by-user") {
        return;
      }

      setError("Google sign-in failed. Please try again.");
    } finally {
      setLoggingIn(null);
    }
  };

  if (loading) {
    return (
      <main className="min-h-dvh entry-page flex flex-col">
        <TopNav />
        <div className="flex flex-1 items-center justify-center">
          <div className="h-9 w-9 rounded-full border-3 border-[#B197FC]/40 border-t-[#7C3AED] animate-spin" />
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-dvh entry-page flex flex-col">
      <TopNav />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-4 py-6 sm:px-8">
        <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          {/* Left: Overlapping Pastel Student Portraits + Floating Chat Bubble */}
          <div className="animate-liquid-enter relative flex items-center justify-center py-4 md:border-r md:border-[#E6E1DC] dark:md:border-white/10 md:pr-10">
            <div className="relative flex items-center justify-center">
              {/* Floating Speech Bubble */}
              <div className="animate-liquid-float absolute -top-6 left-1/2 -translate-x-1/2 z-20 rounded-full border-[1.5px] border-[#18181B] dark:border-white/30 bg-white dark:bg-[#1F1D2C] px-4 py-1.5 shadow-[0_6px_18px_rgba(24,24,27,0.08)]">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#18181B] dark:bg-white animate-pulse" />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#18181B] dark:bg-white animate-pulse"
                    style={{ animationDelay: "0.2s" }}
                  />
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#18181B] dark:bg-white animate-pulse"
                    style={{ animationDelay: "0.4s" }}
                  />
                </div>
              </div>

              <SparkleBurst
                color="#312E81"
                className="absolute -left-5 top-2 h-7 w-7 -rotate-45 dark:opacity-80"
              />
              <AvatarNeckHeadphonesBoy className="h-38 w-38 sm:h-48 sm:w-48 -mr-5 z-10 animate-liquid-float drop-shadow-md" />
              <AvatarRoundGlassesGirl
                variant="pink"
                className="h-38 w-38 sm:h-48 sm:w-48 -ml-5 mt-8 animate-liquid-float-alt drop-shadow-md"
              />
              <SparkleBurst
                color="#E11D48"
                className="absolute -right-5 top-4 h-7 w-7 rotate-45"
              />
            </div>
          </div>

          {/* Right: Welcome Headline & Sign-In Actions */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <div className="relative inline-block">
              <h1 className="animate-liquid-enter display-outline text-[38px] sm:text-[50px] lg:text-[56px]">
                WELCOME TO
                <br />
                KMEGLE.
              </h1>
              <SparkleBurst
                color="#A78BFA"
                className="pointer-events-none absolute -top-3 -right-8 hidden sm:block h-7 w-7 rotate-12"
              />
            </div>

            <p className="animate-liquid-enter-delay-1 mt-4 max-w-md text-sm sm:text-base text-[#3F3F46] dark:text-[#D4D3E0] leading-relaxed">
              Sign in with your IIIT Kottayam account to start chatting with
              your campus.
            </p>

            <div className="animate-liquid-enter-delay-2 mt-7 flex w-full max-w-sm flex-col gap-3">
              <button
                type="button"
                onClick={() => handleLogin("google")}
                disabled={!!loggingIn}
                className="liquid-btn inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#18181B] dark:bg-gradient-to-r dark:from-[#8B5CF6] dark:to-[#7C3AED] px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_12px_28px_rgba(24,24,27,0.18)] disabled:opacity-60 cursor-pointer"
              >
                {loggingIn === "google" ? (
                  <>
                    <span className="h-4 w-4 rounded-full border-2 border-white/35 border-t-white animate-spin" />
                    Opening Google...
                  </>
                ) : (
                  <>
                    <GoogleGlyph />
                    Continue with Google
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleLogin("college")}
                disabled={!!loggingIn}
                className="liquid-btn inline-flex w-full items-center justify-center gap-3 rounded-full border-[1.5px] border-[#18181B] dark:border-white/25 bg-white dark:bg-white/10 px-6 py-3.5 text-sm sm:text-base font-bold text-[#18181B] dark:text-white shadow-xs disabled:opacity-60 cursor-pointer"
              >
                {loggingIn === "college" ? (
                  <>
                    <span className="h-4 w-4 rounded-full border-2 border-[#7C3AED]/35 border-t-[#7C3AED] animate-spin" />
                    Opening Account Chooser...
                  </>
                ) : (
                  <>
                    <svg
                      className="h-5 w-5 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="3" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                    Use College Email
                  </>
                )}
              </button>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-full bg-rose-100/90 dark:bg-rose-950/60 px-4 py-2 text-sm font-medium text-rose-700 dark:text-rose-200"
              >
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Bottom 3-Column Trust Strip */}
        <section
          aria-label="Account privacy and security"
          className="animate-liquid-enter-delay-3 mt-12 w-full max-w-3xl"
        >
          <div className="grid grid-cols-3 gap-3 sm:gap-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EDE7FE] dark:bg-[#8B5CF6]/20 text-[#5B21B6] dark:text-[#DDD6FE]">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#18181B] dark:text-[#FAF8F6] leading-snug">
                IIIT Kottayam students only
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FCE7F3] dark:bg-pink-500/20 text-[#9D174D] dark:text-pink-200">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#18181B] dark:text-[#FAF8F6] leading-snug">
                Your identity stays private
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-2.5 sm:gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FEF3C7] dark:bg-amber-500/20 text-[#92400E] dark:text-amber-200">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#18181B] dark:text-[#FAF8F6] leading-snug">
                Quick and secure
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
