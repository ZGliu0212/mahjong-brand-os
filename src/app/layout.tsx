import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/lib/auth-context";
import { I18nProvider } from "@/lib/i18n-context";
import { AppSidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mahjong Brand OS",
  description: "B2B Content Platform for American Mahjong Manufacturing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex">
        <I18nProvider>
          <AuthProvider>
            <TooltipProvider>
              <AppSidebar />
              <div className="flex flex-1 flex-col ml-64">
                <Header />
                <main className="flex-1 p-6 bg-zinc-50 dark:bg-zinc-900">
                  {children}
                </main>
              </div>
            </TooltipProvider>
          </AuthProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
