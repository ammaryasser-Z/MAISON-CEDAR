import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Book a Table",
  description: "Request a table at Maison Cedar, a cafe and restaurant in Mar Mikhael, Beirut.",
};

export default function BookingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}