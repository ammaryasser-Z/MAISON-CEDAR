import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Visit Maison Cedar",
  description: "Find Maison Cedar on Garden Street in Mar Mikhael, Beirut. See opening hours and contact information.",
};

export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}