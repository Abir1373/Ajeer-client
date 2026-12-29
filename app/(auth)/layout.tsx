import Image from "next/image";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main dir="ltr" className="min-h-screen bg-[#f3f4f6] p-3 sm:p-5 lg:p-6">
      <div className="mx-auto grid min-h-[calc(100vh-1.5rem)] max-w-[1440px] overflow-hidden rounded-3xl bg-white shadow-[0_24px_80px_-40px_rgba(15,23,42,0.35)] sm:min-h-[calc(100vh-2.5rem)] lg:min-h-[calc(100vh-3rem)] lg:grid-cols-2">
        <section className="relative min-h-[220px] overflow-hidden bg-slate-900 lg:min-h-0">
          <Image
            src="/auth.png"
            alt="A welcoming digital workspace"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-950/20 via-slate-950/45 to-indigo-950/75" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10 lg:p-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              Ajir workspace
            </p>
            <h2 className="max-w-md text-2xl font-semibold leading-tight sm:text-3xl">
              A calmer way to manage your work.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-6 text-white/75">
              Sign in to continue to your secure workspace.
            </p>
          </div>
        </section>

        <section className="flex items-center justify-center bg-[#fbfaf8] px-6 py-10 sm:px-10 lg:px-14">
          <div className="w-full max-w-[400px]">{children}</div>
        </section>
      </div>
    </main>
  );
}
