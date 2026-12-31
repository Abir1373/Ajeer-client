"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { T, useLanguage } from "@/app/providers/LanguageProvider";

type Permit = {
  _id?: string;
  permitID?: string;
  permitNumber?: string;
  permitType?: string;
  workerName?: string;
  iqamaNumber?: string;
  profession?: string;
  status?: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://ajeerr.qiwa.online";
const STATUSES = ["Valid", "Expired", "Cancelled"];

export default function AllRecordsPage() {
  const { dir } = useLanguage();
  const [permits, setPermits] = useState<Permit[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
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
        if (!response.ok) throw new Error("Could not load records.");
        return response.json() as Promise<Permit[]>;
      })
      .then(setPermits)
      .catch((err: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Could not load records.",
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const visiblePermits = useMemo(() => {
    const query = search.trim().toLowerCase();
    return permits.filter((permit) => {
      const searchableText = [
        permit.permitNumber,
        permit.workerName,
        permit.iqamaNumber,
        permit.profession,
        permit.permitType,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(query);
      const matchesStatus =
        statusFilter === "all" || permit.status?.toLowerCase() === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [permits, search, statusFilter]);

  async function deleteRecord(permit: Permit) {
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
      if (!response.ok) throw new Error("Could not delete record.");
      setPermits((current) => current.filter((item) => item.permitID !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete record.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main
      dir={dir}
      className="min-h-full rounded-xl bg-[#f4f7f6] p-4 text-[#123b32] sm:p-6 lg:p-8"
    >
      <div className="mx-auto max-w-[1450px] space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold sm:text-3xl">
              <T en="All Records" ar="جميع السجلات" />
            </h1>
            <p className="mt-1 text-sm text-[#60736b]">
              <T
                en="Search and manage your permit records."
                ar="ابحث عن سجلات التصاريح وأدرها."
              />
            </p>
          </div>
          <Link
            href="/AddEmployee"
            className="btn border-0 bg-[#16765d] text-white hover:bg-[#105f4b]"
          >
            ＋ <T en="Create New Record" ar="إنشاء سجل جديد" />
          </Link>
        </header>

        <section className="overflow-hidden rounded-xl border border-[#e0e7e3] bg-white">
          <div className="flex flex-col gap-3 border-b border-[#e5eae7] p-4 sm:flex-row">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, Iqama, permit or profession"
              aria-label="Search records"
              className="input input-bordered h-11 min-w-0 flex-1 border-[#cfe1d8] bg-white text-sm text-[#173b32] focus:border-[#198754] focus:outline-[#198754]"
            />
            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              aria-label="Filter by status"
              className="select select-bordered h-11 w-full border-[#dce5e0] bg-white text-sm text-[#173b32] sm:w-48"
            >
              <option value="all">All statuses</option>
              {STATUSES.map((status) => (
                <option key={status} value={status.toLowerCase()}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <p
              role="alert"
              className="m-4 rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <div className="overflow-x-auto">
            <table className="table min-w-[1100px]">
              <thead className="bg-[#f8faf9] text-xs text-[#60736b]">
                <tr>
                  <th>
                    <T en="Permit Number" ar="رقم التصريح" />
                  </th>
                  <th>
                    <T en="Worker Name" ar="اسم العامل" />
                  </th>
                  <th>
                    <T en="Permit Type" ar="نوع التصريح" />
                  </th>
                  <th>
                    <T en="Iqama Number" ar="رقم الإقامة" />
                  </th>
                  <th>
                    <T en="Profession" ar="المهنة" />
                  </th>
                  <th>
                    <T en="Status" ar="الحالة" />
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
                      colSpan={7}
                      className="py-10 text-center text-sm text-zinc-500"
                    >
                      <T en="Loading records…" ar="جارٍ تحميل السجلات…" />
                    </td>
                  </tr>
                ) : visiblePermits.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="py-10 text-center text-sm text-zinc-500"
                    >
                      <T en="No records found." ar="لم يتم العثور على سجلات." />
                    </td>
                  </tr>
                ) : (
                  visiblePermits.map((permit, index) => {
                    const id = permit.permitID;
                    const rowKey = id || permit._id || `record-${index}`;
                    const isValid =
                      (permit.status ?? "").toLowerCase() === "valid";
                    const viewHref = id
                      ? `/permit-link/${encodeURIComponent(id)}`
                      : null;
                    const editHref = id
                      ? `/Edit/${encodeURIComponent(id)}`
                      : null;

                    return (
                      <tr
                        key={rowKey}
                        className="border-[#e8eeeb] hover:bg-[#fbfdfc]"
                      >
                        <td className="font-semibold text-[#08705b]">
                          {permit.permitNumber || "—"}
                        </td>
                        <td>{permit.workerName || "—"}</td>
                        <td>{permit.permitType || "—"}</td>
                        <td>{permit.iqamaNumber || "—"}</td>
                        <td>{permit.profession || "—"}</td>
                        <td>
                          <span
                            className={`badge badge-sm border-0 ${isValid ? "bg-[#e4f3e9] text-[#126a4f]" : "bg-zinc-100 text-zinc-600"}`}
                          >
                            {permit.status || "Unknown"}
                          </span>
                        </td>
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
                            {editHref ? (
                              <Link
                                href={editHref}
                                className="btn btn-xs bg-amber-100 text-amber-800 hover:bg-amber-200"
                              >
                                <T en="Edit" ar="تعديل" />
                              </Link>
                            ) : (
                              <button
                                type="button"
                                disabled
                                className="btn btn-xs bg-amber-100 text-amber-800 opacity-50"
                              >
                                <T en="Edit" ar="تعديل" />
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => void deleteRecord(permit)}
                              disabled={!id || deletingId === id}
                              className="btn btn-xs bg-rose-100 text-rose-700 hover:bg-rose-200 disabled:opacity-50"
                            >
                              {deletingId === id ? (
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

          <footer className="border-t border-[#e8eeeb] px-5 py-3 text-xs text-zinc-500">
            <T
              en={`Showing ${visiblePermits.length} of ${permits.length} records`}
              ar={`عرض ${visiblePermits.length} من ${permits.length} سجل`}
            />
          </footer>
        </section>
      </div>
    </main>
  );
}
