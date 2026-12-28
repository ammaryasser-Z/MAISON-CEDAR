import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Online Order",
  description: "Create a demo takeout order from the Maison Cedar cafe and restaurant menu.",
  robots: { index: false, follow: false },
};

export default function OrderLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}