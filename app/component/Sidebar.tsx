"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HiArrowRightOnRectangle,
  HiOutlineGlobeAlt,
  HiOutlinePlusCircle,
  HiOutlineQueueList,
  HiOutlineSquares2X2,
} from "react-icons/hi2";
import { T, useLanguage } from "../providers/LanguageProvider";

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
  const { locale, dir, toggleLocale } = useLanguage();
  const isArabic = locale === "ar";

  return (
    <aside
      dir={dir}
      className="flex min-h-screen w-[72px] shrink-0 flex-col bg-[#10372f] px-2 py-5 text-white sm:w-[248px] sm:px-[18px] sm:py-7"
    >
      <div className="flex items-center gap-3 border-b border-white/10 px-1 pb-6 sm:px-2 sm:pb-7">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] border border-emerald-200/60 text-xl font-extrabold text-emerald-100">
          A
        </div>
        <div className="hidden min-w-0 sm:block">
          <div className="text-[25px] font-extrabold leading-none tracking-[1px]">
            AZIR
          </div>
          <div className="mt-1 text-[11px] text-emerald-100/80">
            <T en="Record Management" ar="إدارة السجلات" />
          </div>
        </div>
      </div>

      <nav
        className="mt-6 sm:mt-7"
        aria-label={isArabic ? "التنقل الرئيسي" : "Main navigation"}
      >
        <ul className="menu menu-sm w-full gap-2 p-0">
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
                  className={`flex min-h-12 items-center justify-center gap-3 rounded-lg border-l-[3px] px-2 text-sm font-semibold rtl:border-l-0 rtl:border-r-[3px] sm:justify-start sm:px-3 ${
                    active
                      ? "border-emerald-200 bg-[#237858] text-white hover:bg-[#237858]"
                      : "border-transparent text-emerald-50/90 hover:bg-white/[0.07]"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline">
                    <T en={label} ar={arLabel} />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto border-t border-white/10 px-1 pt-4 sm:px-2 sm:pt-5">
        <div className="flex items-center justify-center gap-3 sm:justify-start">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#d4ebe1] text-sm font-extrabold text-[#12634f]">
            A
          </div>
          <div className="hidden min-w-0 sm:block">
            <div className="truncate text-sm font-bold">
              <T en="Administrator" ar="المسؤول" />
            </div>
            <div className="text-xs text-emerald-100/75">
              <T en="Admin workspace" ar="مساحة الإدارة" />
            </div>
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
          className="btn btn-ghost btn-sm mt-3 min-h-9 w-full justify-center gap-2 px-1 text-emerald-50/90 hover:bg-white/[0.07] sm:justify-start sm:px-0"
        >
          <HiOutlineGlobeAlt className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">
            {isArabic ? "English" : "العربية"}
          </span>
        </button>

        <button
          type="button"
          title={isArabic ? "تسجيل الخروج" : "Sign out"}
          className="btn btn-ghost btn-sm mt-1 min-h-9 w-full justify-center gap-2 px-1 text-emerald-50/90 hover:bg-white/[0.07] sm:justify-start sm:px-0"
        >
          <HiArrowRightOnRectangle
            className="h-5 w-5 shrink-0"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">
            <T en="Sign out" ar="تسجيل الخروج" />
          </span>
        </button>
      </div>
    </aside>
  );
}
