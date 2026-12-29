"use client";

import { Suspense, useState } from "react";
import { useParams } from "next/navigation";
import { QRCodeCanvas } from "qrcode.react";
import { useLanguage } from "@/app/providers/LanguageProvider";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function PermitShareContent() {
  const { permitID } = useParams<{ permitID: string }>();
  const { locale, dir } = useLanguage();
  const [copied, setCopied] = useState(false);
  const permitUrl = `${SITE_URL}/notice-verification/${encodeURIComponent(permitID)}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(permitUrl);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const downloadQr = () => {
    const canvas =
      document.querySelector<HTMLCanvasElement>("#permit-qr canvas");
    if (!canvas) return;

    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = `permit-${permitID}-qr.png`;
    link.click();
  };

  return (
    <main
      lang={locale}
      dir={dir}
      className="flex min-h-screen items-center justify-center bg-white px-4 py-12 text-slate-900"
    >
      <section className="card w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60">
        <div className="card-body items-center gap-5 p-6 text-center sm:p-9">
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800">
            Permit ready to share
          </span>
          <h1 className="text-2xl font-semibold tracking-tight">Permit link</h1>
          <p className="text-sm leading-6 text-slate-600">
            Copy the link or download its QR code to share this permit.
          </p>

          <label
            className="w-full text-start text-sm font-medium text-slate-700"
            htmlFor="permit-link"
          >
            Shareable link
          </label>
          <input
            id="permit-link"
            dir="ltr"
            className="input input-bordered w-full border-slate-300 bg-slate-50 text-slate-800 focus:border-emerald-600 focus:outline-none"
            value={permitUrl}
            readOnly
          />

          <div
            id="permit-qr"
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <QRCodeCanvas value={permitUrl} size={220} includeMargin />
          </div>

          <div className="card-actions grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            <button
              type="button"
              onClick={copyLink}
              className="btn border-0 bg-[#198754] text-white hover:bg-[#157347]"
            >
              {copied ? "Copied!" : "Copy link"}
            </button>
            <a
              href={permitUrl}
              className="btn border border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
            >
              Open URL
            </a>
            <button
              type="button"
              onClick={downloadQr}
              className="btn border border-emerald-700 bg-white text-emerald-800 hover:bg-emerald-50"
            >
              QR code
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function PermitSharePage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-white text-slate-600">
          Loading permit link...
        </main>
      }
    >
      <PermitShareContent />
    </Suspense>
  );
}
