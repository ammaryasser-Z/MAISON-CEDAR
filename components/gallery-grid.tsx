"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useSite } from "@/components/site-provider";

const photos = [
  { src: "photo-1517248135467-4c7edcad34c4", title: "At the table", ar: "حول المائدة", shape: "tall" },
  { src: "photo-1495474472287-4d71bcdd2085", title: "The morning ritual", ar: "طقوس الصباح", shape: "wide" },
  { src: "photo-1547592180-85f173990554", title: "A little something to share", ar: "طبق نتشاركه", shape: "regular" },
  { src: "photo-1555507036-ab1f4038808a", title: "Fresh from the oven", ar: "طازج من الفرن", shape: "regular" },
  { src: "photo-1525351484163-7529414344d8", title: "A slow lunch", ar: "غداء على مهل", shape: "wide" },
  { src: "photo-1488477181946-6428a0291777", title: "Save room for sweet", ar: "اتركوا مكاناً للحلو", shape: "tall" },
];

export function GalleryGrid() {
  const { locale } = useSite();
  const [active, setActive] = useState<number | null>(null);
  return <section className="gallery-page"><header className="gallery-heading"><span className="eyebrow"><i /> {locale === "en" ? "LITTLE MOMENTS, WELL SPENT" : "لحظات صغيرة تستحق"}</span><h1>{locale === "en" ? <>The room<br /><em>between moments.</em></> : <>مساحة<br /><em>بين اللحظات.</em></>}</h1><p>{locale === "en" ? "A look around our table, our kitchen, and the people who make it feel like home." : "نظرة حول مائدتنا ومطبخنا والأشخاص الذين يجعلونهما كالبيت."}</p></header><div className="gallery-grid">{photos.map((photo, index) => <button key={photo.src} className={`gallery-tile ${photo.shape}`} onClick={() => setActive(index)} aria-label={locale === "en" ? `View ${photo.title}` : `عرض ${photo.ar}`}><span className="gallery-tile-image" style={{ backgroundImage: `url(https://images.unsplash.com/${photo.src}?auto=format&fit=crop&w=1000&q=85)` }} /><span className="gallery-caption">{locale === "en" ? photo.title : photo.ar}</span></button>)}</div>{active !== null ? <div className="lightbox" role="dialog" aria-modal="true" aria-label={locale === "en" ? photos[active].title : photos[active].ar} onClick={() => setActive(null)}><button className="lightbox-close" onClick={() => setActive(null)} aria-label={locale === "en" ? "Close image" : "إغلاق الصورة"}><X /></button><div className="lightbox-image" style={{ backgroundImage: `url(https://images.unsplash.com/${photos[active].src}?auto=format&fit=crop&w=1800&q=90)` }} onClick={(event) => event.stopPropagation()} /><p>{locale === "en" ? photos[active].title : photos[active].ar}</p></div> : null}</section>;
}