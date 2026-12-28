import type { Metadata } from "next";
import { SiteProvider } from "@/components/site-provider";
import { SiteShell } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Maison Cedar | Cafe & Table",
    template: "%s | Maison Cedar",
  },
  description:
    "A neighborhood cafe by day and a Lebanese-inspired dining room by night. Visit Maison Cedar for coffee, seasonal plates, and warm hospitality.",
  keywords: ["cafe", "restaurant", "Lebanese food", "coffee", "dining"],
  openGraph: {
    title: "Maison Cedar | Cafe & Table",
    description: "Coffee in the morning. A table worth lingering over in the evening.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" data-scroll-behavior="smooth">
      <body>
        <SiteProvider>
          <SiteShell>{children}</SiteShell>
        </SiteProvider>
      </body>
    </html>
  );
}