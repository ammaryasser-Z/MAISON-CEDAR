"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { menuItems } from "@/lib/menu";
import { useSite } from "@/components/site-provider";

export default function MenuPage() {
  const { locale, addItem } = useSite();
  const [section, setSection] = useState<"cafe" | "restaurant">("cafe");
  const [category, setCategory] = useState("All");
  const [added, setAdded] = useState<string | null>(null);
  const categories = useMemo(() => ["All", ...new Set(menuItems.filter((item) => item.section === section).map((item) => item.category))], [section]);
  const visibleItems = menuItems.filter((item) => item.section === section && (category === "All" || item.category === category));

  useEffect(() => {
    const targetSection = window.location.hash === "#restaurant" ? "restaurant" : "cafe";
    if (window.location.hash === "#restaurant" || window.location.hash === "#cafe") {
      const timer = window.setTimeout(() => {
        setSection(targetSection);
        document.getElementById("menu-options")?.scrollIntoView();
      }, 0);
      return () => window.clearTimeout(timer);
    }
  }, []);

  function chooseSection(value: "cafe" | "restaurant") {
    setSection(value);
    setCategory("All");
  }

  return (
    <>
      <section className="page-hero menu-hero"><div className="page-hero-photo menu-photo" /><div className="page-hero-content"><span className="eyebrow light"><i /> {locale === "en" ? "MADE WITH CARE, SERVED GENEROUSLY" : "بكل عناية وكرم"}</span><h1>{locale === "en" ? <>A menu for<br /><em>every hour.</em></> : <>قائمة لكل<br /><em>الأوقات.</em></>}</h1><p>{locale === "en" ? "Start with a coffee. Stay for supper. Everything is better when shared." : "ابدأوا بقهوة، وابقوا للعشاء. كل شيء أجمل حين نتشاركه."}</p></div></section>
      <section className="menu-page-content" id="menu-options">
        <div className="menu-toolbar"><div className="menu-tabs" role="tablist" aria-label="Menu type"><button className={section === "cafe" ? "selected" : ""} onClick={() => chooseSection("cafe")} role="tab" aria-selected={section === "cafe"}>{locale === "en" ? "Cafe" : "المقهى"}</button><button className={section === "restaurant" ? "selected" : ""} onClick={() => chooseSection("restaurant")} role="tab" aria-selected={section === "restaurant"}>{locale === "en" ? "Restaurant" : "المطعم"}</button></div><Link className="text-link" href="/order">{locale === "en" ? "Your order" : "طلبكم"} <ArrowUpRight size={14} /></Link></div>
        <div className="category-filters" aria-label={locale === "en" ? "Filter by category" : "تصفية حسب الفئة"}>{categories.map((value) => <button key={value} className={category === value ? "selected" : ""} onClick={() => setCategory(value)}>{locale === "ar" ? translateCategory(value) : value}</button>)}</div>
        <div className="menu-grid">{visibleItems.map((item, index) => <article className="menu-item" key={item.id} style={{ animationDelay: `${index * 45}ms` }}><div className="menu-item-image" style={{ backgroundImage: `url(https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=750&q=82)` }}><span>{locale === "en" ? item.category : translateCategory(item.category)}</span></div><div className="menu-item-info"><div><h2>{locale === "en" ? item.name : item.arabicName}</h2><p>{locale === "en" ? item.description : item.arabicDescription}</p></div><div className="menu-item-bottom"><strong>${item.price.toFixed(2)}</strong><button className="add-button" onClick={() => { addItem(item); setAdded(item.id); window.setTimeout(() => setAdded(null), 1200); }} aria-label={`${locale === "en" ? "Add" : "أضف"} ${locale === "en" ? item.name : item.arabicName} ${locale === "en" ? "to order" : "إلى الطلب"}`}><Plus size={17} />{added === item.id ? <span>{locale === "en" ? "Added" : "أُضيف"}</span> : null}</button></div></div></article>)}</div>
        <div className="menu-note"><span>✳</span><p>{locale === "en" ? "Our menu follows the seasons. Please let our team know about allergies or dietary needs." : "تتغير قائمتنا مع المواسم. أخبروا فريقنا عن أي حساسية أو احتياجات غذائية."}</p></div>
      </section>
    </>
  );
}

function translateCategory(category: string) {
  const translations: Record<string, string> = { All: "الكل", Coffee: "القهوة", Bakery: "المخبوزات", "All day": "طوال اليوم", "To begin": "للبداية", "To share": "للمشاركة", "From the kitchen": "من المطبخ", "Something sweet": "شيء حلو" };
  return translations[category] ?? category;
}