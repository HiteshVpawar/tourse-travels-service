"use client";

import { BUSINESS_EMAIL, BUSINESS_NAME, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/business";
import { usePreferences } from "@/components/AppPreferences";
import Link from "next/link";

export default function Footer() {
  const { language, t } = usePreferences();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link href="/#home" className="brand footer-brand"><span className="brand-mark">RT</span><span className="brand-copy"><strong>RAJE</strong><small>TOURS & TRAVELS</small></span></Link>
          <p>{t(language, "footerDescription")}</p>
        </div>
        <div><h3>{t(language, "quickLinks")}</h3><Link href="/#cars">{t(language, "ourCars")}</Link><Link href="/#routes">{t(language, "popularRoutes")}</Link><Link href="/#about">{t(language, "aboutUs")}</Link><Link href="/#contact">{t(language, "contact")}</Link></div>
        <div><h3>{t(language, "getInTouch")}</h3><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">{t(language, "whatsappLabel")}: +{WHATSAPP_NUMBER}</a><a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a></div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} {BUSINESS_NAME}. {t(language, "allRightsReserved")}</div>
    </footer>
  );
}
