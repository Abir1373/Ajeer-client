import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Suspense } from "react";
import "./globals.css";
import { LanguageProvider } from "./providers/LanguageProvider";

export const metadata: Metadata = {
  title: "Ajir | Check Ajir Permit",
  description: "Ajir | Check Ajir Permit",
  icons: {
    icon: "/5.png",
    shortcut: "/5.png",
    apple: "/5.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" data-theme="light" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.cdnfonts.com/css/frutiger-lt-arabic"
        />
      </head>
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        <Suspense fallback={null}>
          <LanguageProvider>{children}</LanguageProvider>
        </Suspense>
      </body>
    </html>
  );
}
