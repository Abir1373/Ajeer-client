"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth-client";

export default function HomePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");

  useEffect(() => {
    if (!isPending && !session) router.replace("/login");
  }, [isPending, session, router]);

  const handleSignOut = async () => {
    setIsSigningOut(true);
    setSignOutError("");

    try {
      const { error } = await authClient.signOut();
      if (error) {
        setSignOutError(
          error.message || "Could not sign out. Please try again.",
        );
        return;
      }
      router.replace("/login");
      router.refresh();
    } catch {
      setSignOutError("Could not sign out. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  };

  if (isPending || !session) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#f6f8f6] px-6">
        <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-600" />
          <p className="text-sm text-slate-600">Checking your session…</p>
        </div>
      </main>
    );
  }

  const displayName = session.user.name?.trim() || "there";
  const initials =
    session.user.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "A";

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6f8f6] text-slate-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-48 h-[520px] w-[520px] rounded-full bg-emerald-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -left-32 h-[480px] w-[480px] rounded-full bg-sky-100/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-6 sm:px-8 sm:py-9">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#123b34] text-sm font-bold text-white shadow-sm">
              A
            </div>
            <div>
              <p className="text-sm font-extrabold tracking-[0.14em]">AZIR</p>
              <p className="text-xs text-slate-500">Record management</p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-2 text-xs font-medium text-emerald-800 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Secure workspace
          </div>
        </header>

        <section className="mt-10 overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-44px_rgba(15,23,42,0.35)] sm:mt-14">
          <div className="grid lg:grid-cols-[1.35fr_0.85fr]">
            <div className="px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                Your workspace
              </p>
              <h1 className="mt-4 max-w-xl text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Welcome, {displayName}.
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
                You’re signed in and ready to continue. Your records and
                workspace tools are one step away.
              </p>

              <button
                type="button"
                onClick={() => router.push("/Overview")}
                className="mt-8 inline-flex h-12 items-center justify-center gap-3 rounded-xl bg-[#123b34] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#194d43] focus:outline-none focus:ring-4 focus:ring-emerald-900/10"
              >
                Open dashboard
                <span aria-hidden="true">→</span>
              </button>

              <div className="mt-10 border-t border-slate-100 pt-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
                  Signed in as
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-emerald-50 text-sm font-bold text-emerald-800 ring-1 ring-emerald-100">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      {session.user.name || "Account"}
                    </p>
                    <p className="truncate text-sm text-slate-500">
                      {session.user.email}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <aside className="relative flex min-h-[260px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#123b34] via-[#174d43] to-[#1f6b57] p-7 text-white sm:p-10 lg:min-h-full lg:p-12">
              <div
                aria-hidden="true"
                className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute -right-5 -top-5 h-44 w-44 rounded-full border border-white/10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-white/[0.04]"
              />

              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-2xl border border-white/15 bg-white/10 text-xl">
                  ✦
                </div>
                <h2 className="mt-8 max-w-xs text-2xl font-semibold leading-snug">
                  Everything you need, in one place.
                </h2>
                <p className="mt-3 max-w-xs text-sm leading-6 text-emerald-50/75">
                  Keep your work organized and pick up where you left off.
                </p>
              </div>

              <div className="relative mt-10 flex items-center justify-between border-t border-white/15 pt-5">
                <span className="text-xs text-emerald-50/70">
                  AJIR WORKSPACE
                </span>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={isSigningOut}
                  className="rounded-lg px-3 py-2 text-xs font-medium text-white/80 transition hover:bg-white/10 hover:text-white disabled:opacity-60"
                >
                  {isSigningOut ? "Signing out…" : "Sign out"}
                </button>
              </div>
              {signOutError && (
                <p
                  role="alert"
                  className="relative mt-3 rounded-lg bg-white/10 px-3 py-2 text-xs text-white"
                >
                  {signOutError}
                </p>
              )}
            </aside>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-slate-400">
          Ajeer record management · Secure access
        </p>
      </div>
    </main>
  );
}
