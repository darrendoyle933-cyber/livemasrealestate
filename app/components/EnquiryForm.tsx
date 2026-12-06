"use client";
import { useState, type FormEvent } from "react";
import { company, whatsappUrl } from "../lib/data";
import { newId, useDemoStore } from "../lib/store";
export function EnquiryForm({ listingId, interest = "buy" }: { listingId?: string; interest?: string }) {
  const { update } = useDemoStore();
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; const d = new FormData(form);
    update(s => ({ ...s, enquiries: [{ id: newId("enquiry"), name: String(d.get("name")), phone: String(d.get("phone")), interest: String(d.get("interest")), message: String(d.get("message")), listingId, createdAt: new Date().toISOString(), status: "New" }, ...s.enquiries] }));
    setSent(true); form.reset();
  }
  return <div className="form-card">{sent && <p className="success-box" role="status">Your enquiry is saved in this preview. Livemas will not receive it until you send it on WhatsApp or call.</p>}<form className="form-grid" onSubmit={submit}><div className="field"><label htmlFor="enquiry-name">Your name</label><input id="enquiry-name" name="name" autoComplete="name" required maxLength={90}/></div><div className="field"><label htmlFor="enquiry-phone">Phone number</label><input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" required maxLength={35}/></div><div className="field span-2"><label htmlFor="enquiry-interest">I’m interested in</label><select id="enquiry-interest" name="interest" defaultValue={interest}><option value="buy">Buy a home</option><option value="sell">Sell a property</option><option value="build">Build or renovate</option><option value="land">Land</option><option value="roofing">Roofing</option></select></div><div className="field span-2"><label htmlFor="enquiry-message">How can we help?</label><textarea id="enquiry-message" name="message" required maxLength={1500}/></div><div className="span-2 inline-actions"><button className="button button-primary" type="submit">Save enquiry</button><a className="button button-gold" href={whatsappUrl("Hello Livemas Properties, I would like to make an enquiry.")} target="_blank" rel="noreferrer">Continue on WhatsApp ↗</a></div><small className="span-2 noindex-note">This preview stores form entries in this browser only. To contact Livemas, use WhatsApp, phone, or email.</small></form><p className="noindex-note" style={{marginTop:14}}>Direct contact: <a href={`tel:${company.phone}`}>{company.phoneDisplay}</a> · <a href={`mailto:${company.email}`}>{company.email}</a></p></div>;
}
