import type { Metadata, Viewport } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Providers } from "@/lib/i18n";
import { ToastProvider } from "@/components/ui/Toast";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  display: "swap",
  variable: "--font-vazir",
});

export const metadata: Metadata = {
  title: "ParsiLearn | پارسی‌لِرن",
  description: "Learn Persian, discover Iranian culture and explore knowledge. Preview with mock data.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#123B50",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" data-theme="light" className={vazir.variable} suppressHydrationWarning>
      <body>
        <Providers>
          <ToastProvider>
            <Header />
            <main id="main" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          <BottomNav />
          </ToastProvider>
        </Providers>
      </body>
    </html>
  );
}
