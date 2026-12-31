"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { T, useLanguage } from "@/app/providers/LanguageProvider";

type PermitForm = {
  permitNumber: string;
  permitType: string;
  status: string;
  startDate: string;
  endDate: string;
  workerName: string;
  iqamaNumber: string;
  nationality: string;
  profession: string;
  gender: string;
  birthDate: string;
  companyNumber: string;
  companyName: string;
};

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "https://ajeerr.qiwa.online"
).replace(/\/+$/, "");

const inputClass =
  "mt-1 h-[38px] w-full rounded-md border border-slate-300 bg-white px-3 text-left text-sm text-slate-900 outline-none [color-scheme:light] focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20";
const labelClass = "block text-left text-sm text-slate-900";
const sectionClass =
  "mb-5 bg-[#198754] px-4 py-3 text-left text-base font-bold text-white";

type ApiErrorBody = {
  message?: string;
};

export default function AddEmployeePage() {
  const router = useRouter();
  const { locale } = useLanguage();
  const isAr = locale === "ar";
  const [createdPermitID, setCreatedPermitID] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<PermitForm>({
    defaultValues: { status: "Valid", gender: "Male" },
  });

  const onSubmit = async (values: PermitForm) => {
    const bytes = crypto.getRandomValues(new Uint8Array(48));
    const base64 = btoa(String.fromCharCode(...bytes));
    const permitID = base64
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");

    try {
      // Direct browser-to-backend request; this does not use a Next.js API route.
      const res = await fetch(`${API_BASE_URL}/api/permits`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, permitID }),
      });

      const responseData = (await res.json().catch(() => ({}))) as ApiErrorBody;
      if (!res.ok) {
        throw new Error(
          responseData.message || `Request failed (${res.status}).`,
        );
      }

      setCreatedPermitID(permitID);
      await Swal.fire(
        isAr ? "تم بنجاح!" : "Success!",
        isAr ? "تمت إضافة التصريح بنجاح." : "Permit added successfully.",
        "success",
      );
    } catch (error) {
      console.error("Permit creation failed:", error);
      const message =
        error instanceof Error
          ? error.message
          : "Could not connect to the server.";
      await Swal.fire(
        isAr ? "خطأ" : "Error",
        isAr
          ? "تعذّر الاتصال بالخادم. تحقق من الاتصال وحاول مرة أخرى."
          : message,
        "error",
      );
    }
  };

  return (
    <section
      lang={locale}
      dir="ltr"
      className="min-h-full border-t border-slate-200 bg-white px-4 py-8 text-left text-slate-900 [color-scheme:light] sm:px-6"
    >
      <div className="mx-auto w-full max-w-7xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
        <header className="bg-[#198754] px-4 py-3 text-left text-white">
          <h1 className="text-[27px] font-semibold">
            <T en="Add Permit" ar="إضافة تصريح" />
          </h1>
        </header>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 bg-white p-4"
        >
          <section>
            <h2 className={sectionClass}>
              <T en="Permit Information" ar="بيانات التصريح" />
            </h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-6">
              <label className={`${labelClass} sm:col-span-3`}>
                <T en="Permit Number" ar="رقم التصريح" />
                <input {...register("permitNumber")} className={inputClass} />
              </label>
              <label className={`${labelClass} sm:col-span-3`}>
                <T en="Permit Type" ar="نوع التصريح" />
                <input {...register("permitType")} className={inputClass} />
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                <T en="Status" ar="الحالة" />
                <select {...register("status")} className={inputClass}>
                  <option value="Valid">{isAr ? "ساري" : "Valid"}</option>
                  <option value="Expired">{isAr ? "منتهي" : "Expired"}</option>
                  <option value="Cancelled">
                    {isAr ? "ملغي" : "Cancelled"}
                  </option>
                </select>
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                <T en="Start Date" ar="تاريخ بداية التصريح" />
                <input
                  {...register("startDate")}
                  type="date"
                  className={inputClass}
                />
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                <T en="End Date" ar="تاريخ انتهاء التصريح" />
                <input
                  {...register("endDate")}
                  type="date"
                  className={inputClass}
                />
              </label>
            </div>
          </section>

          <section>
            <h2 className={sectionClass}>
              <T en="Worker Information" ar="بيانات العامل" />
            </h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-6">
              <label className={`${labelClass} sm:col-span-3`}>
                <T en="Worker Name" ar="اسم العامل" />
                <input {...register("workerName")} className={inputClass} />
              </label>
              <label className={`${labelClass} sm:col-span-3`}>
                <T en="Iqama Number" ar="رقم الهوية / الإقامة" />
                <input {...register("iqamaNumber")} className={inputClass} />
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                <T en="Nationality" ar="الجنسية" />
                <input {...register("nationality")} className={inputClass} />
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                <T en="Profession" ar="المهنة" />
                <input {...register("profession")} className={inputClass} />
              </label>
              <label className={`${labelClass} sm:col-span-2`}>
                <T en="Gender" ar="الجنس" />
                <select {...register("gender")} className={inputClass}>
                  <option value="Male">{isAr ? "ذكر" : "Male"}</option>
                  <option value="Female">{isAr ? "أنثى" : "Female"}</option>
                </select>
              </label>
              <label className={`${labelClass} sm:col-span-3`}>
                <T en="Birth Date" ar="تاريخ الميلاد" />
                <input
                  {...register("birthDate")}
                  type="date"
                  className={inputClass}
                />
              </label>
            </div>
          </section>

          <section>
            <h2 className={sectionClass}>
              <T en="Company Information" ar="بيانات المنشأة" />
            </h2>
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-6">
              <label className={`${labelClass} sm:col-span-3`}>
                <T en="Company Number" ar="رقم المنشأة" />
                <input {...register("companyNumber")} className={inputClass} />
              </label>
              <label className={`${labelClass} sm:col-span-3`}>
                <T en="Company Name" ar="اسم المنشأة" />
                <input {...register("companyName")} className={inputClass} />
              </label>
            </div>
          </section>

          <button
            type="submit"
            disabled={isSubmitting}
            className="verification-action-btn h-[50px] w-full rounded-md bg-[#198754] px-4 text-white hover:bg-[#157347] focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              isAr ? (
                "جارٍ الحفظ…"
              ) : (
                "Saving…"
              )
            ) : (
              <T en="Save Permit" ar="حفظ التصريح" />
            )}
          </button>

          {createdPermitID && (
            <button
              type="button"
              onClick={() =>
                router.push(
                  `/permit-link/${encodeURIComponent(createdPermitID)}`,
                )
              }
              className="verification-action-btn btn btn-outline btn-success w-full"
            >
              <T en="Generate Link" ar="إنشاء رابط" />
            </button>
          )}
        </form>
      </div>
    </section>
  );
}
