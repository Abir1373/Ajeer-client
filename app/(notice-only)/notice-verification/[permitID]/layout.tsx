import Footer from "@/app/shared/Footer";
import Navbar from "@/app/shared/Navbar";
import VirtualAssistant from "@/app/component/VirtualAssistant";
import type { ReactNode } from "react";

export const instant = false;

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div dir="ltr" className="flex min-h-screen bg-white text-slate-900">
      <div className="min-w-0 flex-1 bg-white p-2 sm:p-3">
        <div className="flex min-h-[calc(100vh-1rem)] flex-col overflow-hidden rounded-xl border border-slate-200 bg-white sm:min-h-[calc(100vh-1.5rem)]">
          <header className="border-b border-slate-200 px-4 py-3 sm:px-6">
            <Navbar />
          </header>

          <main className="flex-1 bg-white px-4 py-5 sm:px-6 sm:py-6">
            {children}
          </main>

          <footer className="border-t border-slate-200 px-4 py-3 sm:px-6">
            <Footer />
          </footer>
        </div>
      </div>

      {/* VirtualAssistant controls its own open/minimized size and fixed position. */}
      <VirtualAssistant />
    </div>
  );
}
