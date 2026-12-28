import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoveRight } from "lucide-react";
import { HomeHighlights } from "@/components/home-highlights";
import { Localized } from "@/components/localized";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-image" role="img" aria-label="Sunlit dining room at Maison Cedar" />
        <div className="hero-wash" />
        <div className="hero-content">
          <span className="eyebrow light"><i /> <Localized en="BEIRUT · EST. 2018" ar="بيروت · منذ ٢٠١٨" /></span>
          <h1><Localized en={<>Good mornings.<br /><em>Long evenings.</em></>} ar={<>صباحات جميلة.<br /><em>وأمسيات طويلة.</em></>} /></h1>
          <p><Localized en="A neighborhood cafe by day and a dining room by night. Come as you are; stay a little longer." ar="مقهى الحي في النهار ومطعم دافئ في المساء. أهلاً بكم كما أنتم، ابقوا قليلاً أكثر." /></p>
          <div className="hero-actions"><Link className="button button-light" href="/menu"><Localized en="Explore the menu" ar="اكتشفوا القائمة" /> <MoveRight size={16} /></Link><Link className="text-link light-link" href="/booking"><Localized en="Book a table" ar="احجزوا طاولة" /> <ArrowUpRight size={15} /></Link></div>
        </div>
        <div className="hero-caption"><span>01 / 04</span><span><Localized en="A place to come back to" ar="مكان نعود إليه دائماً" /></span><ArrowDown size={16} /></div>
        <div className="hero-side-note">HOSPITALITY, FROM THE HEART</div>
      </section>
      <section className="intro-band">
        <span className="eyebrow"><i /> <Localized en="A TABLE FOR EVERY MOMENT" ar="مائدة لكل لحظة" /></span>
        <p><Localized en={<>From the first <em>cup</em> to the last shared plate, we make room for the everyday rituals that bring us together.</>} ar={<>من أول <em>فنجان</em> إلى آخر طبق نتشاركه، نحتفي بطقوسنا اليومية التي تجمعنا.</>} /></p>
        <Link className="text-link" href="/about"><Localized en="A little about us" ar="حكايتنا" /> <ArrowUpRight size={15} /></Link>
      </section>
      <HomeHighlights />
      <section className="home-story">
        <div className="story-photo" role="img" aria-label="Fresh bread and mezze served at the table" />
        <div className="story-copy"><span className="eyebrow"><i /> <Localized en="THE WAY WE GATHER" ar="كيف نجتمع" /></span><h2><Localized en={<>Food made to<br /><em>be passed around.</em></>} ar={<>طعام صُنع<br /><em>لنتشاركه معاً.</em></>} /></h2><p><Localized en="Our kitchen follows the seasons and the familiar flavors of home. Plates arrive when they're ready, the coffee is always on, and no one is in a hurry." ar="يتبع مطبخنا المواسم والنكهات المألوفة في بيوتنا. تصل الأطباق حين تجهز، والقهوة لا تنقطع، ولا أحد على عجلة." /></p><Link className="text-link" href="/about"><Localized en="Meet Maison Cedar" ar="تعرّفوا على ميزون سيدر" /> <ArrowUpRight size={15} /></Link></div>
      </section>
      <section className="home-reserve"><div className="reserve-scribble">استمتعوا<br />باللحظة</div><span className="eyebrow light"><i /> <Localized en="YOUR TABLE IS WAITING" ar="طاولتكم بانتظاركم" /></span><h2><Localized en={<>Make an evening<br />of it.</>} ar={<>اجعلوا الأمسية<br />تستحق الحكاية.</>} /></h2><Link className="button button-light" href="/booking"><Localized en="Reserve your table" ar="احجزوا طاولتكم" /> <MoveRight size={16} /></Link></section>
    </>
  );
}