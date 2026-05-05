import type { Metadata } from "next";
import "./globals.css";
import { AppShell } from "@/components/app-shell";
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
        <AppShell groups={groups}>
          {children}
        </AppShell>
        <SearchFAB />
      </body>
    </html>
  );
}
