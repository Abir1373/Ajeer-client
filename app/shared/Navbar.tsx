"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "../providers/LanguageProvider";

const Navbar = () => {
  const { locale } = useLanguage();
  const isAr = locale === "ar";

  return (
    <header dir="ltr" className="w-full border-b border-slate-200 bg-white">
      <nav
        aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"}
        className="flex h-16 w-full items-center justify-between px-5 sm:px-6"
      >
        <Link
          href="/"
          aria-label={
            isAr
              ? "الصفحة الرئيسية لوزارة الموارد البشرية والتنمية الاجتماعية"
              : "Ministry of Human Resources and Social Development home"
          }
          className="flex items-center"
        >
          <Image
            src="/4.png"
            alt={
              isAr
                ? "وزارة الموارد البشرية والتنمية الاجتماعية"
                : "Ministry of Human Resources and Social Development"
            }
            width={308}
            height={114}
            className="h-auto w-28 object-contain sm:w-32"
          />
        </Link>
        <Link
          href="/"
          aria-label={isAr ? "الصفحة الرئيسية لأجير" : "Ajir home"}
          className="flex items-center"
        >
          <Image
            src="/5.png"
            alt={isAr ? "أجير" : "Ajir"}
            width={180}
            height={152}
            className="h-auto w-10 object-contain sm:w-11"
          />
        </Link>
      </nav>
    </header>
  );
};

export default Navbar;
