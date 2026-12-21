"use client";

import { BUSINESS_NAME, WHATSAPP_NUMBER } from "@/lib/business";
import { usePreferences } from "@/components/AppPreferences";

export default function WhatsAppFloat() {
  const { language, t } = usePreferences();
  const message = encodeURIComponent(`${t(language, "whatsappGreeting", { business: BUSINESS_NAME })} ${t(language, "bookingEnquiry")}`);
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
  return <a className="whatsapp-float" href={href} target="_blank" rel="noreferrer" aria-label={t(language, "whatsappEnquiries")}>◉</a>;
}
