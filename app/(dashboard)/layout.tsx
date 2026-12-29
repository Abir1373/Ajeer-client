import type { ReactNode } from "react";
import Sidebar from "../component/Sidebar";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div dir="ltr" className="flex min-h-screen bg-white text-slate-900">
      <Sidebar />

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
    </div>
  );
}
