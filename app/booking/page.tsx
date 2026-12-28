"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CalendarDays, Check } from "lucide-react";
import { useSite } from "@/components/site-provider";

export default function BookingPage() {
  const { locale } = useSite();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [date, setDate] = useState("");
  const now = new Date();
  const today = [now.getFullYear(), String(now.getMonth() + 1).padStart(2, "0"), String(now.getDate()).padStart(2, "0")].join("-");

  function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (date < today) {
      setError(locale === "en" ? "Choose a date from today onward." : "يرجى اختيار تاريخ اليوم أو بعده.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return <section className="booking-page"><div className="booking-image" role="img" aria-label="An intimate table set for dinner" /><div className="booking-content"><span className="eyebrow"><i /> {locale === "en" ? "A PLACE AT THE TABLE" : "مكانكم على المائدة"}</span><h1>{locale === "en" ? <>Stay for<br /><em>another chapter.</em></> : <>ابقوا<br /><em>لفصل آخر.</em></>}</h1><p>{locale === "en" ? "Tell us when and who is joining. We’ll have the table ready." : "أخبرونا متى ستأتون ومن سيرافقكم، وسنجهز الطاولة."}</p>{submitted ? <div className="booking-confirmation"><span><Check size={18} /></span><div><strong>{locale === "en" ? "Your request is on our list." : "أُضيف طلبكم إلى القائمة."}</strong><p>{locale === "en" ? "This is a demo confirmation. Please call us to make a real reservation." : "هذا تأكيد تجريبي. يرجى الاتصال بنا لإجراء حجز فعلي."}</p></div></div> : <form className="booking-form" onSubmit={submitBooking}><label>{locale === "en" ? "Your name" : "الاسم"}<input name="name" autoComplete="name" required minLength={2} placeholder={locale === "en" ? "Name for the table" : "الاسم للحجز"} /></label><label>{locale === "en" ? "Email address" : "البريد الإلكتروني"}<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label><div className="form-row"><label>{locale === "en" ? "Date" : "التاريخ"}<span className="input-icon"><CalendarDays size={15} /><input name="date" type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} required /></span></label><label>{locale === "en" ? "Time" : "الوقت"}<select name="time" required defaultValue=""><option value="" disabled>{locale === "en" ? "Choose" : "اختاروا"}</option><option>12:00</option><option>13:00</option><option>18:00</option><option>19:00</option><option>20:00</option><option>21:00</option></select></label></div><label>{locale === "en" ? "Party size" : "عدد الضيوف"}<select name="guests" required defaultValue=""><option value="" disabled>{locale === "en" ? "How many guests?" : "كم عدد الضيوف؟"}</option>{Array.from({ length: 8 }, (_, index) => <option value={index + 1} key={index}>{index + 1} {locale === "en" ? (index === 0 ? "guest" : "guests") : "ضيوف"}</option>)}<option value="9">9+ {locale === "en" ? "guests" : "ضيوف"}</option></select></label>{error ? <p className="form-error" role="alert">{error}</p> : null}<button className="button button-dark full-button" type="submit">{locale === "en" ? "Request a table" : "اطلبوا طاولة"} <ArrowRight size={16} /></button><small>{locale === "en" ? "Demo form only. No reservation is sent to the restaurant." : "نموذج تجريبي فقط. لن يتم إرسال الحجز إلى المطعم."}</small></form>}</div></section>;
}