"use client";

import Image from "next/image";
import { T, useLanguage } from "../providers/LanguageProvider";

const Footer = () => {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <footer
      lang={locale}
      dir="rtl"
      className="permit-arabic border-t border-slate-200 bg-white text-[#102548]"
    >
      <div
        dir="ltr"
        className="mx-auto grid max-w-[1900px] grid-cols-1 gap-y-6 px-4 py-6 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-8 sm:px-6 sm:py-8 lg:grid-cols-4 lg:px-10 xl:grid-cols-[minmax(760px,3.2fr)_repeat(4,minmax(130px,1fr))] xl:items-start"
      >
        {/* Mobile: authority logo left, partner logos stacked right-aligned on right. Desktop: logos on left, links on right. */}
        <div className="order-5 col-span-1 grid min-h-[168px] grid-cols-2 items-stretch border-t border-slate-200 pt-5 sm:order-1 sm:col-span-2 sm:min-h-0 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-x-6 sm:gap-y-4 sm:border-0 sm:pt-0 lg:col-span-4 xl:col-span-1 xl:flex-nowrap xl:justify-start">
          <div className="flex min-w-0 items-center justify-center border-r border-slate-200 px-2 py-2 sm:border-0 sm:px-0 sm:py-0">
            <Image
              src="/1.png"
              alt={
                isAr ? "هيئة الحكومة الرقمية" : "Digital Government Authority"
              }
              width={550}
              height={132}
              loading="eager"
              className="h-auto w-full max-w-[165px] object-contain sm:w-[245px] sm:max-w-none sm:shrink-0"
            />
          </div>
          <span className="hidden h-12 w-px shrink-0 bg-slate-200 sm:block" />
          <div className="flex min-w-0 flex-col items-end justify-center gap-3 py-1 ps-2 pe-1 sm:flex-row-reverse sm:items-center sm:gap-x-6 sm:px-0 sm:py-0">
            <Image
              src="/4.png"
              alt={
                isAr
                  ? "وزارة الموارد البشرية والتنمية الاجتماعية"
                  : "Ministry of Human Resources and Social Development"
              }
              width={308}
              height={114}
              loading="eager"
              className="h-auto w-[135px] max-w-full object-contain sm:w-[165px] sm:max-w-none sm:shrink-0"
            />
            <Image
              src="/3.png"
              alt={isAr ? "تكامل" : "Takamol"}
              width={153}
              height={72}
              className="h-auto w-[74px] max-w-full object-contain sm:w-[95px] sm:max-w-none sm:shrink-0"
            />
            <Image
              src="/2.png"
              alt={isAr ? "تمكين للتقنيات" : "Tamkeen Technologies"}
              width={298}
              height={69}
              className="h-auto w-[135px] max-w-full object-contain sm:w-[145px] sm:max-w-none sm:shrink-0"
            />
          </div>
        </div>

        <div
          dir="rtl"
          className="order-4 text-right sm:order-2 sm:text-center lg:text-right"
        >
          <h2 className="mb-3 text-[15px] font-semibold sm:mb-4 sm:text-base">
            <T en="Contact us" ar="تواصل معنا" />
          </h2>
          <div
            dir="ltr"
            className="flex items-center justify-end gap-4 sm:justify-center lg:justify-end"
          >
            <span
              aria-label={isAr ? "الهاتف" : "Phone"}
              title={isAr ? "الهاتف" : "Phone"}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px] fill-current"
                aria-hidden="true"
              >
                <path d="M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.28.55 3.6.55a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.19 2.45.55 3.58a1 1 0 0 1-.25 1.02z" />
              </svg>
            </span>
            <span
              aria-label={isAr ? "تيليجرام" : "Telegram"}
              title={isAr ? "تيليجرام" : "Telegram"}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-[18px] w-[18px] fill-current"
                aria-hidden="true"
              >
                <path d="m21.8 4.2-3.2 15.1c-.24 1.07-.87 1.34-1.76.84l-4.88-3.6-2.35 2.26c-.26.26-.48.48-.98.48l.35-4.97 9.05-8.18c.4-.35-.09-.55-.62-.2L6.23 12.98l-4.8-1.5c-1.04-.32-1.06-1.04.22-1.54L20.43 2.8c.86-.31 1.61.2 1.37 1.4z" />
              </svg>
            </span>
            <span
              aria-label={isAr ? "إكس" : "X"}
              title={isAr ? "إكس" : "X"}
              className="text-lg font-bold leading-none"
            >
              𝕏
            </span>
          </div>
        </div>

        <div
          dir="rtl"
          className="order-3 text-right sm:order-3 sm:text-center lg:text-right"
        >
          <h2 className="mb-3 text-[15px] font-semibold sm:mb-4 sm:text-base">
            <T en="Terms and Privacy" ar="الشروط والخصوصية" />
          </h2>
          <nav className="space-y-2 text-[14px] sm:space-y-2.5 sm:text-[15px]">
            <a
              href="/terms-and-conditions"
              className="block hover:text-emerald-700"
            >
              <T en="Terms and Conditions" ar="الشروط والأحكام" />
            </a>
            <a href="/privacy-policy" className="block hover:text-emerald-700">
              <T en="Privacy policy" ar="سياسة الخصوصية" />
            </a>
          </nav>
        </div>

        <div
          dir="rtl"
          className="order-2 text-right sm:order-4 sm:text-center lg:text-right"
        >
          <h2 className="mb-3 text-[15px] font-semibold sm:mb-4 sm:text-base">
            <T en="Support" ar="الدعم" />
          </h2>
          <nav className="space-y-2 text-[14px] sm:space-y-2.5 sm:text-[15px]">
            <a href="/support" className="block hover:text-emerald-700">
              <T en="Support and assistance" ar="الدعم والمساعدة" />
            </a>
            <a href="/faq" className="block hover:text-emerald-700">
              <T en="Frequently Asked Questions" ar="الأسئلة الشائعة" />
            </a>
          </nav>
        </div>

        <div
          dir="rtl"
          className="order-1 text-right sm:order-5 sm:text-center lg:text-right"
        >
          <h2 className="mb-3 text-[15px] font-semibold sm:mb-4 sm:text-base">
            <T en="Employee" ar="الموظف" />
          </h2>
          <nav className="space-y-2 text-[14px] sm:space-y-2.5 sm:text-[15px]">
            <a
              href="/about-hired-worker"
              className="block hover:text-emerald-700"
            >
              <T en="About a hired worker" ar="حول العامل المستأجر" />
            </a>
            <a href="/ajir-services" className="block hover:text-emerald-700">
              <T en="Ajir Services" ar="خدمات أجير" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
