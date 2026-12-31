"use client";

import Image from "next/image";
import Link from "next/link";
import { T, type Locale, useLanguage } from "@/app/providers/LanguageProvider";

export type Permit = {
  _id?: string;
  permitID?: string;
  permitNumber?: string;
  permitType?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  workerName?: string;
  iqamaNumber?: string;
  nationality?: string;
  profession?: string;
  gender?: string;
  birthDate?: string;
  companyNumber?: string;
  companyName?: string;
};

type TextPair = { en: string; ar: string };
type Field = { label: TextPair; value?: string };
type Section = { title: TextPair; fields: Field[] };
type ViewError = "network" | "not_found" | null;

const translatedValues: Record<string, TextPair> = {
  valid: { en: "Valid/Active", ar: "ساري / فعال" },
  active: { en: "Valid", ar: "ساري" },
  expired: { en: "Expired", ar: "منتهي" },
  cancelled: { en: "Cancelled", ar: "ملغي" },
  canceled: { en: "Cancelled", ar: "ملغي" },
  male: { en: "Male", ar: "ذكر" },
  female: { en: "Female", ar: "أنثى" },
};

function Value({ value, locale }: { value?: string; locale: Locale }) {
  const text = value?.trim();
  if (!text) return <>—</>;

  const translated = translatedValues[text.toLowerCase()];
  return translated ? (
    <T en={translated.en} ar={translated.ar} />
  ) : (
    <span key={locale}>{text}</span>
  );
}

export default function PermitVerificationView({
  permit,
  error,
}: {
  permit: Permit | null;
  error: ViewError;
}) {
  const { locale, isArabic } = useLanguage();

  if (error || !permit) {
    const notFound = error === "not_found" || (!error && !permit);
    return (
      <main
        lang={locale}
        dir="ltr"
        className="min-h-screen bg-[#f5f6f6] p-4 text-base text-right text-[#173b32] sm:p-6"
      >
        <div className="mx-auto max-w-3xl">
          <div className="alert alert-error">
            <T
              en={
                notFound
                  ? "Permit not found."
                  : "Could not connect to the permits server."
              }
              ar={
                notFound
                  ? "لم يتم العثور على التصريح."
                  : "تعذّر الاتصال بخادم التصاريح."
              }
            />
          </div>
          <Link href="/" className="link link-primary mt-4 inline-block">
            <T en="Go back" ar="العودة" />
          </Link>
        </div>
      </main>
    );
  }

  const sections: Section[] = [
    {
      title: { en: "Permit data", ar: "بيانات التصريح" },
      fields: [
        {
          label: { en: "Type of permit", ar: "نوع التصريح" },
          value: permit.permitType,
        },
        {
          label: { en: "Permit number", ar: "رقم التصريح" },
          value: permit.permitNumber,
        },
        {
          label: { en: "Declaration expiry date", ar: "تاريخ انتهاء التصريح" },
          value: permit.endDate,
        },
        {
          label: { en: "Declaration start date", ar: "تاريخ بداية التصريح" },
          value: permit.startDate,
        },
      ],
    },
    {
      title: { en: "Employee data", ar: "بيانات العامل" },
      fields: [
        {
          label: { en: "ID/Residence number", ar: "رقم الهوية / الإقامة" },
          value: permit.iqamaNumber,
        },
        {
          label: { en: "Name of the worker", ar: "اسم العامل" },
          value: permit.workerName,
        },
        { label: { en: "Profession", ar: "المهنة" }, value: permit.profession },
        {
          label: { en: "Nationality", ar: "الجنسية" },
          value: permit.nationality,
        },
        {
          label: { en: "Date of birth", ar: "تاريخ الميلاد" },
          value: permit.birthDate,
        },
        { label: { en: "Sex", ar: "الجنس" }, value: permit.gender },
      ],
    },
    {
      title: { en: "Facility data", ar: "بيانات المنشأة" },
      fields: [
        {
          label: { en: "Name of establishment", ar: "اسم المنشأة" },
          value: permit.companyName,
        },
        {
          label: { en: "Establishment number", ar: "رقم المنشأة" },
          value: permit.companyNumber,
        },
      ],
    },
  ];

  const valid = ["valid", "active", "valid/active", "ساري"].includes(
    permit.status?.trim().toLowerCase() ?? "",
  );

  const statusClass = valid
    ? "bg-[#e4f3e9] text-[#126a4d]"
    : "bg-[#eef1ef] text-[#485b53]";

  return (
    <main
      lang={locale}
      dir="ltr"
      className="min-h-screen bg-[#f5f6f6] px-3 py-4 text-base text-right text-[#173b32] sm:px-5 sm:py-6"
    >
      <div className="mx-auto w-full max-w-[1040px]">
        {/* Mobile view */}
        <div className="md:hidden">
          <div className="overflow-hidden border border-[#cbd2d8] bg-white text-[#173b32]">
            <header className="border-b border-[#cbd2d8] text-center">
              <div className="flex min-h-[72px] items-center justify-center gap-3 border-b border-[#cbd2d8] px-3">
                <Image
                  src="/4.png"
                  alt={
                    isArabic
                      ? "وزارة الموارد البشرية والتنمية الاجتماعية"
                      : "Ministry of Human Resources and Social Development"
                  }
                  width={308}
                  height={114}
                  className="h-auto w-[112px] object-contain"
                />
                <Image
                  src="/5.png"
                  alt={isArabic ? "أجير" : "Ajir"}
                  width={180}
                  height={152}
                  className="h-auto w-[58px] object-contain"
                />
              </div>

              <h1 className="border-b border-[#cbd2d8] px-3 py-3 text-center text-base font-semibold text-slate-950">
                <T
                  en="Checking the employee's permit"
                  ar="التحقق من تصريح أجير"
                />
              </h1>

              <div className="flex min-h-[44px] items-center justify-center px-3 py-2 text-center">
                <span
                  className={`rounded-full px-3 py-1 text-center text-base font-semibold ${statusClass}`}
                >
                  <Value value={permit.status} locale={locale} />
                </span>
              </div>
            </header>

            <div className="px-3 pb-5 pt-5">
              <p className="mb-5 text-center text-base text-[#173b32]">
                <T
                  en="The permit has been successfully verified."
                  ar="تم التحقق من التصريح بنجاح."
                />
              </p>

              <div className="text-right">
                {sections.map((section) => (
                  <section key={section.title.en}>
                    <h2 className="border border-[#cbd2d8] bg-[#e9eeee] px-3 py-3 text-right text-base font-semibold text-[#173b32]">
                      <T en={section.title.en} ar={section.title.ar} />
                    </h2>

                    <dl className="grid grid-cols-1 text-right">
                      {section.fields.map((field) => (
                        <div
                          key={field.label.en}
                          className="grid grid-cols-1 border-x border-b border-[#cbd2d8] text-right"
                        >
                          <dt className="flex items-center justify-end bg-[#e9eeee] px-3 py-2.5 text-right text-base text-[#173b32]">
                            <T en={field.label.en} ar={field.label.ar} />
                          </dt>
                          <dd className="flex min-w-0 items-center justify-end break-words bg-[#fcfcfc] px-3 py-2.5 text-right text-base font-medium text-[#173b32]">
                            <Value value={field.value} locale={locale} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Laptop / desktop view */}
        <div className="hidden md:block">
          <div className="overflow-hidden border border-[#cbd2d8] bg-white text-[#173b32]">
            <header
              dir="ltr"
              className="grid grid-cols-1 border-b border-[#cbd2d8] md:grid-cols-[22%_48%_30%]"
            >
              <div className="order-3 flex min-h-[128px] items-center justify-center gap-4 px-3">
                <Image
                  src="/4.png"
                  alt={
                    isArabic
                      ? "وزارة الموارد البشرية والتنمية الاجتماعية"
                      : "Ministry of Human Resources and Social Development"
                  }
                  width={308}
                  height={114}
                  className="h-auto w-[145px] object-contain"
                />
                <Image
                  src="/5.png"
                  alt={isArabic ? "أجير" : "Ajir"}
                  width={180}
                  height={152}
                  className="h-auto w-[76px] object-contain"
                />
              </div>
              <h1 className="order-2 flex min-h-[128px] items-center justify-center border-r border-[#cbd2d8] px-3 py-3 text-center text-3xl font-semibold text-slate-950">
                <T
                  en="Checking the employee's permit"
                  ar="التحقق من تصريح العامل"
                />
              </h1>
              <div className="order-1 flex min-h-[128px] items-center justify-center border-r border-[#cbd2d8] px-3 py-2 text-center">
                <span
                  className={`rounded-full px-3 py-1 text-center text-base font-semibold ${statusClass}`}
                >
                  <Value value={permit.status} locale={locale} />
                </span>
              </div>
            </header>

            <div className="px-[17px] pb-7 pt-8">
              <p className="mb-8 text-center text-base text-[#173b32]">
                <T
                  en="The permit has been successfully verified."
                  ar="تم التحقق من التصريح بنجاح."
                />
              </p>
              <div className="space-y-5">
                {sections.map((section) => (
                  <section key={section.title.en}>
                    <h2 className="border text-xl border-[#cbd2d8] bg-[#e9eeee] px-3 py-3 text-center text-base font-semibold text-[#173b32]">
                      <T en={section.title.en} ar={section.title.ar} />
                    </h2>
                    <dl className="grid grid-cols-2">
                      {section.fields.map((field) => (
                        <div
                          key={field.label.en}
                          className="grid grid-cols-2 border-x border-b border-[#cbd2d8]"
                        >
                          <dt className="order-2 flex items-center justify-center bg-[#e9eeee] px-3 py-2.5 text-center text-base text-lg text-[#173b32]">
                            <T en={field.label.en} ar={field.label.ar} />
                          </dt>
                          <dd className="order-1 flex min-w-0 items-center justify-center break-words bg-[#fcfcfc] px-3 py-2.5 text-center text-base text-lg font-medium text-[#173b32]">
                            <Value value={field.value} locale={locale} />
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
