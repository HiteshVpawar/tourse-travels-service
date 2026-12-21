"use client";

import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import { usePreferences } from "@/components/AppPreferences";
import { cars } from "@/data/cars";
import { popularRoutes } from "@/data/routes";
import { BUSINESS_EMAIL, BUSINESS_NAME, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/business";
import { getCarCopy, localizeCity } from "@/lib/i18n";

export function AboutPageContent() {
  const { language, t } = usePreferences();
  return <section className="page-hero container narrow"><span className="eyebrow">{t(language, "aboutCompany")}</span><h1>{t(language, "aboutTitle")}</h1><p>{t(language, "aboutDescription", { business: BUSINESS_NAME })}</p><div className="about-panel"><h2>{t(language, "ourApproach")}</h2><p>{t(language, "approachDescription")}</p></div></section>;
}

export function ContactPageContent() {
  const { language, t } = usePreferences();
  return <section className="page-hero container narrow"><span className="eyebrow">{t(language, "getInTouch")}</span><h1>{t(language, "contactTitle")}</h1><p>{t(language, "contactPageDescription")}</p><div className="contact-panel"><div><span className="contact-icon">◉</span><h2>{t(language, "whatsappEnquiries")}</h2><p>+{WHATSAPP_NUMBER}</p><a className="button button-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">{t(language, "chatWhatsApp")} ↗</a></div><div><span className="contact-icon">✉</span><h2>Email</h2><p><a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a></p></div><div><span className="contact-icon">◎</span><h2>Instagram</h2><p><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@Dnyaneshwar.pagar.967</a></p></div></div></section>;
}

export function CarsPageContent() {
  const { language, t } = usePreferences();
  return <section className="page-hero container"><span className="eyebrow">{t(language, "fleet")}</span><h1>{t(language, "carsPageTitle")}</h1><p>{t(language, "carsPageDescription")}</p><div className="feature-grid page-cars">{cars.map((car, index) => { const copy = getCarCopy(car.id, language); return <article className="feature-card" key={car.id}><div className="feature-number">0{index + 1}</div><div className="feature-car">🚘</div><h3>{copy.name}</h3><p>{car.models}</p><small>{copy.seats}</small><p>{copy.description}</p></article>; })}</div></section>;
}

export function RoutesPageContent() {
  const { language, t } = usePreferences();
  return <section className="page-hero container"><span className="eyebrow">{t(language, "popularRoutes")}</span><h1>{t(language, "routesPageTitle")}</h1><p>{t(language, "routesPageDescription")}</p><div className="route-list">{popularRoutes.map((route) => <Link href={`/${route.slug}`} key={route.slug} className="route-row"><span>{localizeCity(route.from, language)} <b>→</b> {localizeCity(route.to, language)}</span><small>{t(language, "routeKeyword", { from: localizeCity(route.from, language), to: localizeCity(route.to, language) })}</small><strong>{t(language, "viewRoute")} ↗</strong></Link>)}</div></section>;
}

type RouteData = (typeof popularRoutes)[number];

export function RouteLandingContent({ route }: { route: RouteData }) {
  const { language, t } = usePreferences();
  const from = localizeCity(route.from, language);
  const to = localizeCity(route.to, language);
  return <><section className="route-landing container"><span className="eyebrow">{t(language, "taxiService")}</span><h1>{t(language, "routeKeyword", { from, to })}</h1><p>{t(language, "routeLandingDescription", { from, to, business: BUSINESS_NAME })}</p><div className="route-facts"><span>{t(language, "pickup")}<strong>{from}</strong></span><span>{t(language, "destination")}<strong>{to}</strong></span><span>{t(language, "bookCab")}<strong>{t(language, "directEnquiry")}</strong></span></div><Link className="button button-dark" href="/#booking">{t(language, "enquireThisRoute")} ↓</Link></section><section className="booking-section container"><BookingForm /></section></>;
}

export function NotFoundContent() {
  const { language, t } = usePreferences();
  return <section className="page-hero container narrow"><span className="eyebrow">404</span><h1>{t(language, "notFoundTitle")}</h1><p>{t(language, "notFoundDescription")}</p><Link className="button button-dark" href="/">{t(language, "backHome")}</Link></section>;
}
