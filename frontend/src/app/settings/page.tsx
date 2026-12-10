"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/authContext";
import { useTheme } from "../../context/themeContext";
import TopNav from "../../components/TopNav";
import "../chat/components/chat/call.css";
export default function SettingsPage() {
  const { user, loading, logout } = useAuth();
  const { isDarkMode, toggleDarkMode } = useTheme();
  const router = useRouter();
  const [error, setError] = useState(""),
    [pending, setPending] = useState(false);
  useEffect(() => {
    if (!loading && !user) router.replace("/");
  }, [user, loading, router]);
  const signout = async () => {
    if (pending) return;
    setPending(true);
    setError("");
    try {
      await logout();
      router.replace("/");
    } catch {
      setError("Sign out failed. Please try again.");
    } finally {
      setPending(false);
    }
  };
  return (
    <div className="min-h-dvh entry-page flex flex-col">
      <TopNav />
      <main className="call-app consent-page flex-1 !min-h-0 !bg-transparent">
        <section className="account-card">
          <Link href="/chat" className="inline-flex items-center gap-1.5 text-sm">
            ← Back to camera check
          </Link>
          <h1>YOUR CORNER OF CAMPUS.</h1>
          {loading ? (
            <p>Loading your account…</p>
          ) : (
            user && (
              <>
                <h2>Account</h2>
                <p className="signed-in-pill">{user.email}</p>
                <p>
                  Leaving chat turns off your devices. Camera and microphone
                  controls are available inside chat.
                </p>
                <div className="account-toolbar">
                  <button className="control-button" onClick={toggleDarkMode}>
                    Use {isDarkMode ? "light" : "dark"} theme
                  </button>
                  <button
                    className="control-button"
                    disabled={pending}
                    onClick={() => void signout()}
                  >
                    {pending ? "Signing out…" : "Sign out"}
                  </button>
                </div>
                <h2>Privacy &amp; safety</h2>
                <div className="mt-3 flex flex-col gap-2.5">
                  <Link
                    href="/settings/blocked"
                    className="inline-flex items-center justify-between rounded-2xl border border-[var(--line)] bg-white/60 dark:bg-white/5 px-4 py-3 text-sm !no-underline transition-transform hover:-translate-y-0.5"
                  >
                    <span>Manage blocked students</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <Link
                    href="/policies"
                    className="inline-flex items-center justify-between rounded-2xl border border-[var(--line)] bg-white/60 dark:bg-white/5 px-4 py-3 text-sm !no-underline transition-transform hover:-translate-y-0.5"
                  >
                    <span>Community rules, privacy and support</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
                {error && (
                  <p role="status" className="account-notice">
                    {error}
                  </p>
                )}
              </>
            )
          )}
        </section>
      </main>
    </div>
  );
}
