"use client";

import { FormEvent, useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Permit = {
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

type EditableField =
  | "permitNumber"
  | "permitType"
  | "status"
  | "startDate"
  | "endDate"
  | "workerName"
  | "iqamaNumber"
  | "nationality"
  | "profession"
  | "gender"
  | "birthDate"
  | "companyNumber"
  | "companyName";

const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "https://ajeerr.qiwa.online"
).replace(/\/+$/, "");

const fields: { name: EditableField; label: string; type?: string }[] = [
  { name: "permitNumber", label: "Permit number" },
  { name: "permitType", label: "Permit type" },
  { name: "status", label: "Status" },
  { name: "startDate", label: "Start date", type: "date" },
  { name: "endDate", label: "End date", type: "date" },
  { name: "workerName", label: "Worker name" },
  { name: "iqamaNumber", label: "Iqama number" },
  { name: "nationality", label: "Nationality" },
  { name: "profession", label: "Profession" },
  { name: "gender", label: "Gender" },
  { name: "birthDate", label: "Birth date", type: "date" },
  { name: "companyNumber", label: "Company number" },
  { name: "companyName", label: "Company name" },
];

// Convert Mongo/date strings such as ISO timestamps into values accepted by <input type="date" />.
function dateInputValue(value?: string) {
  if (!value) return "";
  return value.slice(0, 10);
}

export default function EditPage() {
  const { id } = useParams<{ id: string }>();
  const [form, setForm] = useState<Record<EditableField, string>>({
    permitNumber: "",
    permitType: "",
    status: "",
    startDate: "",
    endDate: "",
    workerName: "",
    iqamaNumber: "",
    nationality: "",
    profession: "",
    gender: "",
    birthDate: "",
    companyNumber: "",
    companyName: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPermit() {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(
          `${API_URL}/api/permits/${encodeURIComponent(id)}`,
          { cache: "no-store", signal: controller.signal },
        );
        if (!response.ok) {
          if (response.status === 404) throw new Error("Permit not found.");
          throw new Error("Failed to fetch permit.");
        }

        const permit = (await response.json()) as Permit;
        setForm({
          permitNumber: permit.permitNumber ?? "",
          permitType: permit.permitType ?? "",
          status: permit.status ?? "",
          startDate: dateInputValue(permit.startDate),
          endDate: dateInputValue(permit.endDate),
          workerName: permit.workerName ?? "",
          iqamaNumber: permit.iqamaNumber ?? "",
          nationality: permit.nationality ?? "",
          profession: permit.profession ?? "",
          gender: permit.gender ?? "",
          birthDate: dateInputValue(permit.birthDate),
          companyNumber: permit.companyNumber ?? "",
          companyName: permit.companyName ?? "",
        });
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Could not load permit.",
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    if (id) void loadPermit();
    return () => controller.abort();
  }, [id]);

  function updateField(name: EditableField, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
    setSuccess("");
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_URL}/api/permits/${encodeURIComponent(id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.message ?? "Failed to save permit.");
      }
      setSuccess("Permit changes saved.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save permit.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="p-6 text-slate-700">Loading permit...</p>;
  if (error && !form.permitNumber && !form.workerName) {
    return <p className="p-6 text-red-700">{error}</p>;
  }

  return (
    <main className="mx-auto max-w-4xl p-6 text-slate-900">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Edit Permit</h1>
          <p className="mt-1 text-sm text-slate-500">
            Update the permit details and save your changes.
          </p>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}
      {success && (
        <p
          role="status"
          className="mb-4 rounded-md bg-green-50 p-3 text-sm text-green-700"
        >
          {success}
        </p>
      )}

      <form onSubmit={handleSave}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {fields.map(({ name, label, type = "text" }) => (
            <label
              key={name}
              className="block rounded-md border border-slate-200 bg-white p-4"
            >
              <span className="mb-2 block text-sm text-slate-600">{label}</span>
              <input
                type={type}
                name={name}
                value={form[name]}
                onChange={(event) => updateField(name, event.target.value)}
                className="w-full rounded border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </label>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-blue-700 px-5 py-2.5 font-medium text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save changes"}
          </button>
        </div>
      </form>
    </main>
  );
}
