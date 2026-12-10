"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/authContext";
import TopNav from "../components/TopNav";
import {
  AvatarBucketHat,
  AvatarHeadphoneGlasses,
  AvatarHoodieBoy,
  AvatarLaughingGirl,
  AvatarRoundGlassesGirl,
  AvatarWarmGirl,
  SparkleBurst,
} from "../components/CampusAvatars";

function generateAnonymousId(): string {
  return "anon_" + crypto.randomUUID();
}

export default function LandingPage() {
  const { user, loading: authLoading, login } = useAuth();
  const router = useRouter();

  const [chatMode, setChatMode] = useState<"text" | "video">("video");
  const [isLoading, setIsLoading] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [error, setError] = useState("");

  const dialogRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!showTermsModal) return;
    openerRef.current = document.activeElement as HTMLElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const dialog = dialogRef.current;
    dialog?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setShowTermsModal(false);
      }
      if (event.key !== "Tab" || !dialog) return;
      const controls = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], summary, [tabindex="0"]',
        ),
      );
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (!first) {
        event.preventDefault();
        return;
      }
      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === dialog)
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || document.activeElement === dialog)
      ) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      openerRef.current?.focus();
    };
  }, [showTermsModal]);

  const goToChat = () => {
    router.push(chatMode === "text" ? "/chat?mode=text" : "/chat");
  };

  const handleInitialStart = () => {
    setError("");
    if (user) {
      goToChat();
      return;
    }
    setShowTermsModal(true);
  };

  const handleAgreeAndStart = async () => {
    if (isLoading) return;

    setError("");
    setIsLoading(true);
    setShowTermsModal(false);

    try {
      if (!user) {
        await login();
      }

      let userId = sessionStorage.getItem("kmegle_user_id");
      if (!userId) {
        userId = generateAnonymousId();
        sessionStorage.setItem("kmegle_user_id", userId);
      }

      goToChat();
    } catch (err) {
      console.error("Login error:", err);
      const code =
        err instanceof Object && "code" in err
          ? (err as { code?: string }).code
          : undefined;

      if (code === "auth/popup-closed-by-user") {
        setIsLoading(false);
        return;
      }

      setError("Google sign-in failed. Please try again.");
      setIsLoading(false);
    }
  };

  if (authLoading) {
    return (
      <main className="min-h-dvh entry-page flex flex-col">
        <TopNav />
        <div className="flex flex-1 items-center justify-center">
          <div className="flex items-center gap-3 rounded-full glass-pill px-5 py-2.5 text-sm font-semibold text-[#52525B] dark:text-[#A1A0B3]">
            <span className="h-4 w-4 rounded-full border-2 border-[#B197FC] border-t-[#7C3AED] animate-spin" />
            Opening campus...
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-dvh entry-page flex flex-col relative overflow-x-hidden">
      <TopNav />

      <main className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 pt-4 pb-10 sm:px-8">
        {/* Mobile 3-Avatar Row */}
        <div className="mb-5 flex items-center justify-center gap-4 md:hidden animate-liquid-enter">
          <div className="relative">
            <SparkleBurst
              color="#312E81"
              className="absolute -top-2 -right-3 h-5 w-5 rotate-12 dark:opacity-80"
            />
            <AvatarWarmGirl className="h-15 w-15 animate-liquid-float-alt drop-shadow-sm" />
          </div>
          <AvatarHoodieBoy className="h-18 w-18 -mt-3 animate-liquid-float drop-shadow-md" />
          <div className="relative">
            <SparkleBurst
              color="#DB2777"
              className="absolute -top-2 -right-3 h-5 w-5 rotate-12"
            />
            <AvatarLaughingGirl className="h-16 w-16 animate-liquid-float-alt drop-shadow-sm" />
          </div>
        </div>

        {/* Hero Stage with Surrounding Desktop Floating Avatars */}
        <div className="relative flex w-full max-w-4xl flex-col items-center text-center py-2 sm:py-8">
          {/* Desktop Floating Constellation */}
          <div className="pointer-events-none hidden md:block">
            <div className="absolute -top-8 left-12 lg:left-20 animate-liquid-float">
              <SparkleBurst
                color="#312E81"
                className="absolute -left-8 top-1 h-7 w-7 -rotate-45 dark:opacity-80"
              />
              <AvatarHoodieBoy className="h-26 w-26 drop-shadow-md" />
            </div>

            <div
              className="absolute top-22 -left-4 lg:left-2 animate-liquid-float-alt"
              style={{ animationDelay: "0.6s" }}
            >
              <AvatarWarmGirl className="h-21 w-21 drop-shadow-sm" />
            </div>

            <div
              className="absolute bottom-6 left-2 lg:left-8 animate-liquid-float"
              style={{ animationDelay: "1.2s" }}
            >
              <SparkleBurst
                color="#E11D48"
                className="absolute -left-7 top-0 h-6 w-6 -rotate-45"
              />
              <AvatarHeadphoneGlasses className="h-24 w-24 drop-shadow-md" />
            </div>

            <div
              className="absolute -top-6 right-12 lg:right-20 animate-liquid-float-alt"
              style={{ animationDelay: "0.3s" }}
            >
              <SparkleBurst
                color="#DB2777"
                className="absolute -right-7 top-1 h-7 w-7 rotate-45"
              />
              <AvatarLaughingGirl className="h-25 w-25 drop-shadow-md" />
            </div>

            <div
              className="absolute top-20 -right-2 lg:right-4 animate-liquid-float"
              style={{ animationDelay: "0.9s" }}
            >
              <AvatarBucketHat className="h-20 w-20 drop-shadow-sm" />
            </div>

            <div
              className="absolute bottom-6 right-4 lg:right-10 animate-liquid-float-alt"
              style={{ animationDelay: "1.5s" }}
            >
              <SparkleBurst
                color="#312E81"
                className="absolute -right-7 top-0 h-6 w-6 rotate-45 dark:opacity-80"
              />
              <AvatarRoundGlassesGirl className="h-25 w-25 drop-shadow-md" />
            </div>
          </div>

          {/* Outlined Headline */}
          <h1 className="animate-liquid-enter display-outline relative z-10 text-[42px] sm:text-[62px] md:text-[72px] tracking-[-0.025em] max-w-2xl">
            TALK TO
            <br />
            YOUR CAMPUS.
          </h1>

          {/* Subtitle */}
          <p className="animate-liquid-enter-delay-1 relative z-10 mt-4 max-w-md text-base sm:text-lg text-[#3F3F46] dark:text-[#D4D3E0] leading-relaxed">
            Meet random people from IIIT Kottayam.
            <br />
            <strong className="font-bold text-[#18181B] dark:text-white">
              One conversation at a time.
            </strong>
          </p>

          {/* Liquid Segmented Mode Toggle (Text | Video) */}
          <div className="animate-liquid-enter-delay-2 relative z-10 mt-7">
            <div
              role="group"
              aria-label="Conversation mode"
              className="relative inline-grid grid-cols-2 items-center rounded-full border-[1.5px] border-[#18181B] dark:border-white/25 bg-[#18181B] dark:bg-[#191826] p-1 shadow-[0_8px_24px_rgba(24,24,27,0.12)]"
            >
              {/* Sliding Liquid Thumb */}
              <span
                aria-hidden="true"
                className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white dark:bg-[#8B5CF6] shadow-sm transition-transform duration-500 ease-[var(--ease-spring)] ${
                  chatMode === "video" ? "translate-x-full" : "translate-x-0"
                }`}
              />

              <button
                type="button"
                onClick={() => setChatMode("text")}
                aria-pressed={chatMode === "text"}
                className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-8 py-2.5 text-sm font-bold cursor-pointer transition-colors duration-300 ${
                  chatMode === "text"
                    ? "text-[#18181B] dark:text-white"
                    : "text-white/90 hover:text-white"
                }`}
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Text
              </button>

              <button
                type="button"
                onClick={() => setChatMode("video")}
                aria-pressed={chatMode === "video"}
                className={`relative z-10 inline-flex items-center justify-center gap-2 rounded-full px-6 sm:px-8 py-2.5 text-sm font-bold cursor-pointer transition-colors duration-300 ${
                  chatMode === "video"
                    ? "text-[#18181B] dark:text-white"
                    : "text-white/90 hover:text-white"
                }`}
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="6" width="14" height="12" rx="2.5" />
                  <path d="m16 10 5-3v10l-5-3z" />
                </svg>
                Video
              </button>
            </div>
          </div>

          {/* Primary Pill CTA */}
          <div className="animate-liquid-enter-delay-3 relative z-10 mt-5 inline-flex items-center">
            <button
              id="start-chat-btn"
              type="button"
              onClick={handleInitialStart}
              disabled={isLoading}
              className="liquid-btn inline-flex min-w-[260px] sm:min-w-[310px] items-center justify-center gap-3 rounded-full bg-[#18181B] dark:bg-gradient-to-r dark:from-[#8B5CF6] dark:to-[#7C3AED] px-8 py-4 text-base font-extrabold tracking-wide text-white shadow-[0_14px_32px_rgba(24,24,27,0.22)] dark:shadow-[0_14px_32px_rgba(124,58,237,0.38)] hover:shadow-[0_18px_36px_rgba(124,58,237,0.28)] disabled:opacity-65 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <span className="h-5 w-5 rounded-full border-2 border-white/35 border-t-white animate-spin" />
                  SIGNING IN...
                </>
              ) : (
                <>
                  START CHATTING
                  <svg
                    className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
            <SparkleBurst
              color="#A78BFA"
              className="pointer-events-none -ml-2 -mt-6 hidden sm:block h-7 w-7 rotate-12"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="mt-4 rounded-full bg-rose-100/90 dark:bg-rose-950/60 px-4 py-2 text-sm font-medium text-rose-700 dark:text-rose-200"
            >
              {error}
            </p>
          )}

          {/* Quick secondary action */}
          <div className="animate-liquid-enter-delay-3 mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A0B3]">
            {!user && (
              <Link
                href="/login"
                className="font-semibold text-[#18181B] dark:text-white underline underline-offset-4 hover:text-[#7C3AED] transition-colors"
              >
                Sign in with college account
              </Link>
            )}
            <button
              type="button"
              onClick={() => setShowTermsModal(true)}
              className="font-medium underline underline-offset-4 hover:text-[#7C3AED] transition-colors cursor-pointer"
            >
              Safety &amp; Terms
            </button>
          </div>
        </div>

        {/* 3-Column Trust Strip */}
        <section
          aria-label="Campus trust guarantees"
          className="animate-liquid-enter-delay-3 mt-8 sm:mt-12 w-full max-w-3xl"
        >
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#E6E1DC] dark:sm:divide-white/10 rounded-3xl sm:rounded-none bg-white/50 sm:bg-transparent dark:bg-white/[0.03] sm:dark:bg-transparent p-4 sm:p-0 border border-[#E6E1DC]/70 sm:border-0 dark:border-white/10">
            <div className="flex items-center sm:justify-center gap-3.5 sm:px-5">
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
              <div className="text-left">
                <p className="text-sm font-bold text-[#18181B] dark:text-[#FAF8F6] leading-tight">
                  College verified
                </p>
                <p className="text-xs text-[#71717A] dark:text-[#A1A0B3]">
                  18+ campus access
                </p>
              </div>
            </div>

            <div className="flex items-center sm:justify-center gap-3.5 sm:px-5">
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
                  <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                  <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                  <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                  <line x1="2" y1="2" x2="22" y2="22" />
                </svg>
              </span>
              <div className="text-left">
                <p className="text-sm font-bold text-[#18181B] dark:text-[#FAF8F6] leading-tight">
                  Anonymous conversations
                </p>
                <p className="text-xs text-[#71717A] dark:text-[#A1A0B3]">
                  No public profiles
                </p>
              </div>
            </div>

            <div className="flex items-center sm:justify-center gap-3.5 sm:px-5">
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <div className="text-left">
                <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#18181B] dark:text-[#FAF8F6] leading-tight">
                  Live campus match
                  <span
                    className="inline-block h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"
                    aria-hidden="true"
                  />
                </p>
                <p className="text-xs text-[#71717A] dark:text-[#A1A0B3]">
                  IIIT Kottayam peers
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Editorial Footer */}
      <footer className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 pb-6 pt-2 text-xs text-[#71717A] dark:text-[#A1A0B3]">
        <Link href="/policies" className="hover:text-[#18181B] dark:hover:text-white transition-colors">
          About
        </Link>
        <span aria-hidden="true">·</span>
        <Link href="/policies#privacy" className="hover:text-[#18181B] dark:hover:text-white transition-colors">
          Privacy Policy
        </Link>
        <span aria-hidden="true">·</span>
        <Link href="/policies#terms" className="hover:text-[#18181B] dark:hover:text-white transition-colors">
          Terms of Service
        </Link>
        <span aria-hidden="true">·</span>
        <Link href="/policies#guidelines" className="hover:text-[#18181B] dark:hover:text-white transition-colors">
          Community Guidelines
        </Link>
        <span aria-hidden="true">·</span>
        <a
          href="mailto:aadinadhan17@gmail.com"
          className="hover:text-[#18181B] dark:hover:text-white transition-colors"
        >
          Contact support
        </a>
      </footer>

      {/* Frosted Liquid-Glass Safety & Terms Modal */}
      {showTermsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#18181B]/45 backdrop-blur-md">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="safety-title"
            aria-describedby="safety-description"
            tabIndex={-1}
            className="animate-modal-liquid glass-panel rounded-[28px] max-w-lg w-full max-h-[calc(100dvh-1.5rem)] flex flex-col overflow-hidden focus:outline-none"
          >
            <div className="overflow-y-auto min-h-0 p-5 sm:p-7 pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#EDE7FE] dark:bg-[#8B5CF6]/25 text-[#7C3AED] dark:text-[#DDD6FE]">
                    <svg
                      className="h-5 w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </span>
                  <div>
                    <h2
                      id="safety-title"
                      className="text-xl sm:text-2xl font-extrabold text-[#18181B] dark:text-white tracking-tight"
                    >
                      Safety &amp; Terms
                    </h2>
                    <p
                      id="safety-description"
                      className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A0B3]"
                    >
                      You must agree to these rules before using KMegle.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTermsModal(false)}
                  aria-label="Close modal"
                  className="liquid-icon-btn inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/70 dark:bg-white/10 border border-black/10 dark:border-white/15 text-[#18181B] dark:text-white cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <details className="mt-4 mb-4 rounded-2xl bg-white/55 dark:bg-white/5 border border-white/60 dark:border-white/10 px-4 py-1 text-left">
                <summary className="cursor-pointer py-2.5 text-sm font-bold text-[#7C3AED] dark:text-[#C4B5FD]">
                  Before you connect: data notice
                </summary>
                <div className="space-y-3 pb-3 text-xs sm:text-sm leading-relaxed text-[#52525B] dark:text-[#D4D3E0]">
                  <p>
                    KMegle uses Google sign-in through Firebase Authentication.
                    The service receives your account ID and email. Its database
                    stores your account ID and a keyed hash of your email;
                    service logs may include your email and account ID.
                  </p>
                  <p>
                    Video and audio use WebRTC. Connections may be direct or use
                    a TURN relay when needed. A direct connection can reveal
                    your public IP address to the other participant.
                    KMegle&apos;s reviewed application code does not record
                    video or audio, but another participant can record their
                    screen.
                  </p>
                  <p>
                    For safety, KMegle stores reports, report reasons, blocks
                    and violation records linked to account IDs. Automated
                    content checks run in the browser during a session.
                  </p>
                  <a
                    href="/policies"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center font-semibold underline text-[#7C3AED] dark:text-[#C4B5FD]"
                  >
                    Read Terms &amp; Privacy ↗
                  </a>
                </div>
              </details>

              <div className="space-y-3 text-sm text-[#3F3F46] dark:text-[#E4E4E7] bg-white/60 dark:bg-white/5 p-4 rounded-2xl border border-white/70 dark:border-white/10">
                <div className="flex gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDE7FE] dark:bg-[#8B5CF6]/25 text-xs font-extrabold text-[#7C3AED] dark:text-[#DDD6FE]">
                    1
                  </span>
                  <p>
                    <strong>You must be at least 18 years old</strong> (or the
                    legal age of majority in your jurisdiction) to use KMegle.
                  </p>
                </div>

                <div className="flex gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FCE7F3] dark:bg-pink-500/20 text-xs font-extrabold text-[#BE185D] dark:text-pink-200">
                    2
                  </span>
                  <p>
                    <strong>No nudity, sexual content, or harassment.</strong>{" "}
                    Violations may result in account suspension.
                  </p>
                </div>

                <div className="flex gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FEF3C7] dark:bg-amber-500/20 text-xs font-extrabold text-[#B45309] dark:text-amber-200">
                    3
                  </span>
                  <p>
                    <strong>Report bad behavior.</strong> Use Block &amp; Report
                    whenever someone makes you uncomfortable.
                  </p>
                </div>

                <div className="flex gap-3">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDE7FE] dark:bg-[#8B5CF6]/25 text-xs font-extrabold text-[#7C3AED] dark:text-[#DDD6FE]">
                    4
                  </span>
                  <p>
                    Allow camera &amp; mic access on the next step — your
                    preview stays private until you start matching.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-2.5 p-4 sm:px-7 border-t border-white/50 dark:border-white/10 shrink-0 bg-white/40 dark:bg-white/[0.03]">
              <button
                type="button"
                onClick={() => setShowTermsModal(false)}
                className="liquid-btn w-full sm:w-auto px-6 py-3 rounded-full font-bold text-[#3F3F46] dark:text-[#D4D3E0] bg-white/75 dark:bg-white/10 border border-black/10 dark:border-white/15 cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleAgreeAndStart}
                disabled={isLoading}
                className="liquid-btn w-full flex-1 px-6 py-3 rounded-full font-bold text-white bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] shadow-[0_8px_24px_rgba(124,58,237,0.35)] disabled:opacity-50 cursor-pointer"
              >
                {isLoading
                  ? "Signing in..."
                  : user
                    ? "Continue to Campus"
                    : "Continue with Google"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
