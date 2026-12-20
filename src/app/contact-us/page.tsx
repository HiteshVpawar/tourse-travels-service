import type { Metadata } from "next";
export const metadata: Metadata = { title: "Contact Us", description: "Contact Maharashtra Tour & Travels for taxi route, fare and availability enquiries." };
export default function ContactPage() {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  const ready = phone && !phone.includes("XXXXXXXXXX");
  return <section className="page-hero container narrow"><span className="eyebrow">GET IN TOUCH</span><h1>Let’s plan your next journey</h1><p>Have a route in mind? Contact our travel team to discuss your preferred car, fare and availability.</p><div className="contact-panel"><div><span className="contact-icon">◉</span><h2>WhatsApp enquiries</h2><p>{ready ? `+${phone}` : "Business WhatsApp number will be added soon."}</p>{ready && <a className="button button-whatsapp" href={`https://wa.me/${phone}`} target="_blank" rel="noreferrer">Chat on WhatsApp ↗</a>}</div><div><span className="contact-icon">⌖</span><h2>Service area</h2><p>Maharashtra, India</p></div><div><span className="contact-icon">✉</span><h2>Email</h2><p>Add the company’s official email before launch.</p></div></div></section>;
}
