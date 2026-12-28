import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cafe & Restaurant Menu",
  description: "Browse the Maison Cedar cafe and restaurant menus, from coffee and bakery to seasonal Lebanese-inspired plates.",
};

export default function MenuLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}