"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSite } from "@/components/site-provider";

const highlights = [
  { number: "01", image: "photo-1495474472287-4d71bcdd2085", en: "The cafe", ar: "المقهى", descriptionEn: "Your morning ritual, made a little better.", descriptionAr: "طقوس الصباح كما تحبونها، وأكثر." },
  { number: "02", image: "photo-1547592180-85f173990554", en: "The table", ar: "المائدة", descriptionEn: "Seasonal plates, meant to be shared.", descriptionAr: "أطباق موسمية صُممت لتُشارك." },
  { number: "03", image: "photo-1517248135467-4c7edcad34c4", en: "The gathering", ar: "الجمعة الحلوة", descriptionEn: "A corner for catching up and staying late.", descriptionAr: "زاوية للحكايات والسهرات الطويلة." },
];

export function HomeHighlights() {
  const { locale } = useSite();
  return (
    <section className="highlights-section">
      <div className="section-heading"><div><span className="eyebrow"><i /> {locale === "en" ? "A LITTLE OF BOTH" : "من الاثنين معاً"}</span><h2>{locale === "en" ? <>Two ways to<br /><em>feel at home.</em></> : <>طريقتان<br /><em>للشعور بالبيت.</em></>}</h2></div><Link className="text-link" href="/menu">{locale === "en" ? "View all menus" : "تصفّحوا القوائم"} <ArrowUpRight size={15} /></Link></div>
      <div className="highlight-grid">{highlights.map((item) => <Link className="highlight-card" href={item.number === "01" ? "/menu#cafe" : "/menu#restaurant"} key={item.number}><div className="highlight-image" style={{ backgroundImage: `url(https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1000&q=85)` }} /><div className="highlight-caption"><span>{item.number} / {locale === "en" ? item.en : item.ar}</span><ArrowUpRight size={16} /></div><h3>{locale === "en" ? item.en : item.ar}</h3><p>{locale === "en" ? item.descriptionEn : item.descriptionAr}</p></Link>)}</div>
    </section>
  );
}