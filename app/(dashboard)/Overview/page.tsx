"use client";

import { T, useLanguage } from "@/app/providers/LanguageProvider";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Permit = {
  _id?: string;
  permitID?: string;
  permitNumber?: string;
  permitType?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
  workerName?: string;
};

// Keep NEXT_PUBLIC_API_URL without a trailing slash.
const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://ajeerr.qiwa.online";

function formatDate(value?: string) {
  if (!value) return "—";
  const date = new Date(value.length === 10 ? `${value}T00:00:00` : value);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
}

function getDaysFromToday(value?: string) {
  if (!value) return null;
  const date = new Date(`${value.slice(0, 10)}T00:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((date.getTime() - today.getTime()) / 86400000);
}

export default function OverView() {
  const { dir } = useLanguage();
  const [permits, setPermits] = useState<Permit[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/api/permits`, {
      cache: "no-store",
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("Could not load permits.");
        return response.json() as Promise<Permit[]>;
      })
      .then(setPermits)
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Could not load permits.",
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const query = search.trim().toLowerCase();
  const filteredPermits = permits.filter((permit) =>
    [
      permit.permitNumber,
      permit.permitType,
      permit.status,
      permit.startDate,
      permit.endDate,
      permit.workerName,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase()
      .includes(query),
  );

  const validCount = permits.filter(
    (permit) => permit.status?.toLowerCase() === "valid",
  ).length;
  const expiringSoonCount = permits.filter((permit) => {
    const days = getDaysFromToday(permit.endDate);
    return days !== null && days >= 0 && days <= 30;
  }).length;
  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const permit of permits) {
      const type = permit.permitType || "Other";
      counts[type] = (counts[type] ?? 0) + 1;
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [permits]);
  const maxTypeCount = Math.max(1, ...typeCounts.map(([, count]) => count));

  async function deletePermit(permit: Permit) {
    const id = permit.permitID;
    if (!id || !window.confirm(`Delete permit ${permit.permitNumber || id}?`))
      return;
    setDeletingId(id);
    setError("");
    try {
      const response = await fetch(
        `${API_URL}/api/permits/${encodeURIComponent(id)}`,
        { method: "DELETE" },
      );
      if (!response.ok) throw new Error("Could not delete permit.");
      setPermits((current) => current.filter((item) => item.permitID !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete permit.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main
      dir={dir}
      className="min-h-full rounded-2xl bg-[#f4f7f6] p-4 text-[#123b32] sm:p-6 lg:p-8"
    >
      <div className="mx-auto max-w-[1450px] space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#648078]">
              Permit management
            </p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">
              <T en="Overview" ar="نظرة عامة" />
            </h1>
            <p className="mt-2 text-sm text-[#60736b]">
              <T
                en="A quick view of your permit portfolio."
                ar="نظرة سريعة على جميع التصاريح."
              />
            </p>
          </div>
          <Link
            href="/AddEmployee"
            className="inline-flex items-center gap-2 rounded-xl bg-[#16765d] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#105f4b]"
          >
            <span aria-hidden="true">＋</span>
            <T en="Create New Record" ar="إنشاء سجل جديد" />
          </Link>
        </header>

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <section
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          aria-label="Permit statistics"
        >
          <article className="rounded-2xl bg-[#103d33] p-5 text-white shadow-sm">
            <p className="text-sm font-medium text-emerald-100">
              <T en="Total permits" ar="إجمالي التصاريح" />
            </p>
            <p className="mt-3 text-4xl font-extrabold">
              {loading ? "—" : permits.length}
            </p>
            <p className="mt-2 text-xs text-emerald-100">
              <T en="All records in the system" ar="جميع السجلات في النظام" />
            </p>
          </article>
          <article className="rounded-2xl border border-[#d6e7de] bg-white p-5 shadow-sm">
            <p className="text-sm font-medium text-[#60736b]">
              <T en="Valid permits" ar="التصاريح السارية" />
            </p>
            <p className="mt-3 text-4xl font-extrabold text-[#126a4f]">
              {loading ? "—" : validCount}
            </p>
            <p className="mt-2 text-xs text-[#60736b]">
              {loading || permits.length === 0
                ? "—"
                : `${Math.round((validCount / permits.length) * 100)}% of all permits`}
            </p>
          </article>
          <article className="rounded-2xl border border-amber-100 bg-amber-50 p-5 shadow-sm">
            <p className="text-sm font-medium text-amber-900">
              <T en="Expiring in 30 days" ar="تنتهي خلال ٣٠ يومًا" />
            </p>
            <p className="mt-3 text-4xl font-extrabold text-amber-800">
              {loading ? "—" : expiringSoonCount}
            </p>
            <p className="mt-2 text-xs text-amber-800">
              <T
                en="Review these permits soon"
                ar="يرجى مراجعة هذه التصاريح قريبًا"
              />
            </p>
          </article>
          <article className="rounded-2xl border border-[#d6e7de] bg-[#eaf4ef] p-5 shadow-sm">
            <p className="text-sm font-medium text-[#47665b]">
              <T en="Permit types" ar="أنواع التصاريح" />
            </p>
            <p className="mt-3 text-4xl font-extrabold text-[#126a4f]">
              {loading ? "—" : typeCounts.length}
            </p>
            <p className="mt-2 text-xs text-[#60736b]">
              <T en="Different categories" ar="فئات مختلفة" />
            </p>
          </article>
        </section>

        <div className="grid gap-6 xl:grid-cols-[0.8fr_1.7fr]">
          <section className="rounded-2xl border border-[#e0e7e3] bg-white p-5 shadow-sm">
            <div className="mb-5 flex items-center justify-between gap-3">
              <div>
                <h2 className="font-bold text-[#173b32]">
                  <T en="Permits by type" ar="التصاريح حسب النوع" />
                </h2>
                <p className="mt-1 text-xs text-[#71827b]">
                  <T en="Current record mix" ar="توزيع السجلات الحالي" />
                </p>
              </div>
              <span className="rounded-full bg-[#eaf4ef] px-3 py-1 text-xs font-semibold text-[#126a4f]">
                {loading ? "—" : permits.length}
              </span>
            </div>
            {loading ? (
              <p className="py-8 text-center text-sm text-slate-500">
                <T en="Loading…" ar="جارٍ التحميل…" />
              </p>
            ) : typeCounts.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                <T en="No permit data yet." ar="لا توجد بيانات تصاريح بعد." />
              </p>
            ) : (
              <div className="space-y-5">
                {typeCounts.map(([type, count]) => (
                  <div key={type}>
                    <div className="mb-2 flex justify-between text-sm">
                      <span className="font-medium text-[#36574b]">{type}</span>
                      <span className="text-[#71827b]">{count}</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[#edf2ef]">
                      <div
                        className="h-full rounded-full bg-[#16765d]"
                        style={{ width: `${(count / maxTypeCount) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="overflow-hidden rounded-2xl border border-[#e0e7e3] bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e5eae7] px-5 py-4">
              <div>
                <h2 className="font-bold">
                  <T en="Permit records" ar="سجلات التصاريح" />
                </h2>
                <p className="mt-1 text-xs text-[#71827b]">
                  <T
                    en="View, edit, or remove a record."
                    ar="اعرض سجلًا أو عدّله أو احذفه."
                  />
                </p>
              </div>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search permits"
                aria-label="Search permits"
                className="input input-bordered h-10 w-full border-[#dce5e0] bg-white text-sm text-[#183b32] sm:w-56"
              />
            </div>

            <div className="overflow-x-auto">
              <table className="table min-w-[850px]">
                <thead className="bg-[#f8faf9] text-xs text-[#60736b]">
                  <tr>
                    <th>
                      <T en="Permit" ar="التصريح" />
                    </th>
                    <th>
                      <T en="Worker" ar="العامل" />
                    </th>
                    <th>
                      <T en="Status" ar="الحالة" />
                    </th>
                    <th>
                      <T en="End date" ar="تاريخ الانتهاء" />
                    </th>
                    <th>
                      <T en="Actions" ar="الإجراءات" />
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-10 text-center text-sm text-zinc-500"
                      >
                        <T en="Loading permits…" ar="جارٍ تحميل التصاريح…" />
                      </td>
                    </tr>
                  ) : filteredPermits.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-10 text-center text-sm text-zinc-500"
                      >
                        <T
                          en="No permits found."
                          ar="لم يتم العثور على تصاريح."
                        />
                      </td>
                    </tr>
                  ) : (
                    filteredPermits.slice(0, 6).map((permit, index) => {
                      const rowId =
                        permit.permitID || permit._id || `permit-${index}`;
                      const valid = permit.status?.toLowerCase() === "valid";
                      const viewHref = permit.permitID
                        ? `/permit-link/${encodeURIComponent(permit.permitID)}`
                        : null;
                      const editHref = permit.permitID
                        ? `/Edit/${encodeURIComponent(permit.permitID)}`
                        : null;
                      return (
                        <tr
                          key={rowId}
                          className="border-[#e8eeeb] hover:bg-[#fbfdfc]"
                        >
                          <td>
                            <p className="font-semibold text-[#08705b]">
                              {permit.permitNumber || "—"}
                            </p>
                            <p className="text-xs text-[#71827b]">
                              {permit.permitType || "—"}
                            </p>
                          </td>
                          <td>{permit.workerName || "—"}</td>
                          <td>
                            <span
                              className={`badge badge-sm border-0 ${valid ? "bg-[#e4f3e9] text-[#126a4f]" : "bg-zinc-100 text-zinc-600"}`}
                            >
                              {permit.status || "Unknown"}
                            </span>
                          </td>
                          <td>{formatDate(permit.endDate)}</td>
                          <td>
                            <div className="flex gap-2">
                              {viewHref && (
                                <Link
                                  href={viewHref}
                                  className="btn btn-xs border-[#dce5e0] bg-white text-[#36574b]"
                                >
                                  <T en="View" ar="عرض" />
                                </Link>
                              )}
                              {editHref && (
                                <Link
                                  href={editHref}
                                  className="btn btn-xs bg-amber-100 text-amber-800"
                                >
                                  <T en="Edit" ar="تعديل" />
                                </Link>
                              )}
                              <button
                                type="button"
                                onClick={() => void deletePermit(permit)}
                                disabled={
                                  !permit.permitID ||
                                  deletingId === permit.permitID
                                }
                                className="btn btn-xs bg-rose-100 text-rose-700 disabled:opacity-50"
                              >
                                {deletingId === permit.permitID ? (
                                  "Deleting…"
                                ) : (
                                  <T en="Delete" ar="حذف" />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8eeeb] px-5 py-3 text-xs text-zinc-500">
              <span>
                {loading ? (
                  <T en="Loading…" ar="جارٍ التحميل…" />
                ) : (
                  <T
                    en={`Showing ${Math.min(filteredPermits.length, 6)} of ${filteredPermits.length} matching permits`}
                    ar={`عرض ${Math.min(filteredPermits.length, 6)} من ${filteredPermits.length} تصريح مطابق`}
                  />
                )}
              </span>
              <Link
                href="/AllRecords"
                className="font-semibold text-[#16765d] hover:underline"
              >
                <T en="See all records →" ar="عرض جميع السجلات ←" />
              </Link>
            </footer>
          </section>
        </div>
      </div>
    </main>
  );
}
