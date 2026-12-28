"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Instagram, Menu, X } from "lucide-react";
import { useState } from "react";
import { useSite } from "@/components/site-provider";

const links = [
  { href: "/menu", en: "Menu", ar: "القائمة" },
  { href: "/booking", en: "Reservations", ar: "الحجوزات" },
  { href: "/gallery", en: "Gallery", ar: "معرض الصور" },
  { href: "/about", en: "Our story", ar: "حكايتنا" },
  { href: "/contact", en: "Find us", ar: "زورونا" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const { locale, toggleLocale, cart } = useSite();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const count = cart.reduce((total, line) => total + line.quantity, 0);

  return (
    <>
      <div className="announcement">{locale === "en" ? "A little more time around the table." : "مساحة أوسع للحظات الجميلة حول المائدة."}</div>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Maison Cedar home">
          <span className="brand-mark">MC</span>
          <span><strong>MAISON CEDAR</strong><small>CAFE & TABLE</small></span>
        </Link>
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} className={pathname === link.href ? "active" : ""} href={link.href} onClick={() => setOpen(false)}>
              {locale === "en" ? link.en : link.ar}
            </Link>
          ))}
          <Link className="nav-order-mobile" href="/order" onClick={() => setOpen(false)}>{locale === "en" ? "Order" : "اطلب"} ({count})</Link>
        </nav>
        <div className="header-actions">
          <button className="language-switch" onClick={toggleLocale} aria-label={locale === "en" ? "Switch to Arabic" : "Switch to English"}>
            {locale === "en" ? "عربي" : "EN"}
          </button>
          <Link className="header-order" href="/order"><span>{locale === "en" ? "Order" : "اطلب"}</span><span className="cart-count">{count}</span></Link>
          <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close navigation" : "Open navigation"}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <div className="footer-top">
          <div>
            <Link className="brand footer-brand" href="/"><span className="brand-mark">MC</span><span><strong>MAISON CEDAR</strong><small>CAFE & TABLE</small></span></Link>
            <p>{locale === "en" ? "Coffee in the morning. A table worth lingering over in the evening." : "قهوة في الصباح ومائدة تستحق البقاء حولها حتى المساء."}</p>
          </div>
          <div className="footer-links">
            <Link href="/menu">{locale === "en" ? "Menu" : "القائمة"}</Link>
            <Link href="/booking">{locale === "en" ? "Reservations" : "الحجوزات"}</Link>
            <Link href="/contact">{locale === "en" ? "Contact" : "تواصلوا معنا"}</Link>
          </div>
          <div className="footer-address"><span>{locale === "en" ? "VISIT US" : "زورونا"}</span><p>18 Garden Street<br />Beirut, Lebanon</p><a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Maison Cedar</span><span>{locale === "en" ? "Made for moments that linger." : "للحظات التي تبقى."}</span><Link href="/contact">{locale === "en" ? "Get directions" : "الاتجاهات"} <ArrowUpRight size={13} /></Link></div>
      </footer>
    </>
  );
}