import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { SearchFAB } from "@/components/search-fab";
import { getPageGroups } from "@/lib/wiki";

export const metadata: Metadata = {
  title: "huml wiki — design memory",
  description: "LLM-maintained knowledge wiki for huml Health UX research",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const groups = getPageGroups();

  return (
    <html lang="en" className="dark">
      <body className="bg-bg-base text-text-primary min-h-screen">
        <div className="aurora-bg" />
        <div className="relative z-10 flex min-h-screen">
          <Sidebar groups={groups} />
          <main className="flex-1 min-w-0 overflow-y-auto">
            {children}
          </main>
        </div>
        <SearchFAB />
      </body>
    </html>
  );
}
