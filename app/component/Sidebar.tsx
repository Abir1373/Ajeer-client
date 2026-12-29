"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  HiArrowRightOnRectangle,
  HiOutlineGlobeAlt,
  HiOutlinePlusCircle,
  HiOutlineQueueList,
  HiOutlineSquares2X2,
} from "react-icons/hi2";
import { T, useLanguage } from "../providers/LanguageProvider";
import { authClient } from "../lib/auth-client";

const items = [
  {
    label: "Overview",
    arLabel: "نظرة عامة",
    href: "/Overview",
    Icon: HiOutlineSquares2X2,
  },
  {
    label: "Create Record",
    arLabel: "إنشاء سجل",
    href: "/AddEmployee",
    Icon: HiOutlinePlusCircle,
  },
  {
    label: "All Records",
    arLabel: "جميع السجلات",
    href: "/AllRecords",
    Icon: HiOutlineQueueList,
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, dir, toggleLocale } = useLanguage();
  const { data: session, isPending } = authClient.useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const isArabic = locale === "ar";

  const userName = session?.user?.name?.trim() || (isPending ? "…" : "Account");
  const userEmail = session?.user?.email || "";
  const initials =
    userName === "…"
      ? "…"
      : userName
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0])
          .join("")
          .toUpperCase() || "A";

  const handleSignOut = async () => {
    setIsSigningOut(true);
    setSignOutError("");

    try {
      const { error } = await authClient.signOut();
      if (error) {
        setSignOutError(error.message || "Could not sign out.");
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

  return (
    <aside
      dir={dir}
      className="sticky top-0 flex h-screen w-[76px] shrink-0 flex-col overflow-y-auto border-r border-white/5 bg-gradient-to-b from-[#123b34] to-[#0d2c28] px-2.5 py-5 text-white shadow-xl sm:w-[260px] sm:px-4 sm:py-6"
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-1 pb-5 sm:px-2 sm:pb-6">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-emerald-200/40 bg-white/[0.06] text-lg font-extrabold text-emerald-100 shadow-inner">
          A
        </div>
        <div className="hidden min-w-0 sm:block">
          <div className="text-xl font-extrabold leading-none tracking-[0.12em]">
            AZIR
          </div>
          <div className="mt-1.5 text-[11px] text-emerald-100/65">
            <T en="Record Management" ar="إدارة السجلات" />
          </div>
        </div>
      </div>

      <nav
        className="mt-6 sm:mt-8"
        aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}
      >
        <p className="mb-3 hidden px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-100/45 sm:block">
          <T en="Workspace" ar="مساحة العمل" />
        </p>
        <ul className="space-y-1.5">
          {items.map(({ label, arLabel, href, Icon }) => {
            const active =
              pathname === href ||
              (href !== "/" && pathname.startsWith(`${href}/`));

            return (
              <li key={href}>
                <Link
                  href={href}
                  title={isArabic ? arLabel : label}
                  aria-current={active ? "page" : undefined}
                  className={`group flex min-h-11 items-center justify-center gap-3 rounded-xl px-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200/70 sm:justify-start sm:px-3 ${
                    active
                      ? "bg-emerald-100/15 font-semibold text-white shadow-sm ring-1 ring-inset ring-emerald-100/15"
                      : "text-emerald-50/75 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 shrink-0 transition-colors ${
                      active
                        ? "text-emerald-100"
                        : "text-emerald-100/65 group-hover:text-emerald-100"
                    }`}
                    aria-hidden="true"
                  />
                  <span className="hidden sm:inline">
                    <T en={label} ar={arLabel} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto pt-8">
        {signOutError && (
          <p
            role="alert"
            className="mb-3 hidden rounded-lg bg-rose-400/10 px-3 py-2 text-xs text-rose-100 sm:block"
          >
            {signOutError}
          </p>
        )}

        <div className="mb-3 flex items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-2 sm:justify-start sm:p-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-100 text-xs font-bold text-[#145b4c]">
            {initials}
          </div>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate text-sm font-semibold text-white">
              {userName}
            </p>
            <p className="truncate text-xs text-emerald-100/60">
              {userEmail || (isArabic ? "مساحة الإدارة" : "Admin workspace")}
            </p>
          </div>
        </div>

        <button
          type="button"
          title={
            isArabic
              ? "تغيير اللغة إلى الإنجليزية"
              : "Switch language to Arabic"
          }
          onClick={toggleLocale}
          className="flex min-h-10 w-full items-center justify-center gap-3 rounded-xl px-2 text-sm text-emerald-50/75 transition hover:bg-white/[0.07] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200/70 sm:justify-start sm:px-3"
        >
          <HiOutlineGlobeAlt className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">
            {isArabic ? "English" : "العربية"}
          </span>
        </button>

        <button
          type="button"
          title={isArabic ? "تسجيل الخروج" : "Sign out"}
          onClick={handleSignOut}
          disabled={isSigningOut || isPending || !session}
          className="mt-1 flex min-h-10 w-full items-center justify-center gap-3 rounded-xl px-2 text-sm text-emerald-50/75 transition hover:bg-rose-400/10 hover:text-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200/70 disabled:cursor-not-allowed disabled:opacity-50 sm:justify-start sm:px-3"
        >
          <HiArrowRightOnRectangle
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">
            {isSigningOut ? (
              isArabic ? (
                "جارٍ تسجيل الخروج…"
              ) : (
                "Signing out…"
              )
            ) : (
              <T en="Sign out" ar="تسجيل الخروج" />
            )}
          </span>
        </button>

        {signOutError && (
          <p
            role="alert"
            className="mt-2 text-center text-[10px] text-rose-200 sm:hidden"
          >
            {isArabic ? "تعذّر تسجيل الخروج" : "Sign out failed"}
          </p>
        )}
      </div>
    </aside>
  );
}
