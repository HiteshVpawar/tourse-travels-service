"use client";

import BookingForm from "@/components/BookingForm";
import Image from "next/image";
import { popularRoutes } from "@/data/routes";
import { cars } from "@/data/cars";
import { jyotirlingas } from "@/data/jyotirlingas";
import { BUSINESS_EMAIL, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/business";
import { getCarCopy, localizeCity } from "@/lib/i18n";
import { usePreferences } from "@/components/AppPreferences";

export default function HomePage() {
  const { language, t } = usePreferences();

  return (
    <>
      <section className="hero" id="home">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">{t(language, "heroEyebrow")}</span>
            <h1>{t(language, "heroTitle")}<br /><em>{t(language, "heroTitleEmphasis")}</em></h1>
            <p>{t(language, "heroDescription")}</p>
            <div className="hero-points"><span>✓ {t(language, "easyBooking")}</span><span>✓ {t(language, "multipleCars")}</span><span>✓ {t(language, "travelSupport")}</span></div>
            <a className="button button-primary" href="#booking">{t(language, "planJourney")} <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="hero-stamp"><strong>MH</strong><span>{t(language, "exploreMore").split("\n").map((line, index) => <span key={line}>{index > 0 && <br />}{line}</span>)}</span></div>
      </section>

      <section className="booking-section container reveal" id="booking"><BookingForm /></section>

      <section className="section container" id="cars">
        <div className="section-heading reveal"><div><span className="eyebrow">{t(language, "travelYourWay")}</span><h2>{t(language, "chooseRide")}</h2></div><a className="text-link" href="#booking">{t(language, "findRide")} ↓</a></div>
        <div className="feature-grid">
          {cars.map((car, index) => { const copy = getCarCopy(car.id, language); return <article className="feature-card reveal" key={car.id}><div className="feature-number">0{index + 1}</div><div className="feature-car" aria-hidden="true">{["🚙", "🚘", "🚐", "🚙"][index]}</div><h3>{copy.name}</h3><p>{car.models} · {copy.seats}</p><small>{copy.description}</small></article>; })}
        </div>
      </section>

      <section className="routes-band" id="routes">
        <div className="container">
          <div className="section-heading reveal"><div><span className="eyebrow eyebrow-light">{t(language, "popularJourneys")}</span><h2>{t(language, "whereNext")}</h2></div><a className="text-link light-link" href="#booking">{t(language, "planTrip")} ↓</a></div>
          <div className="route-grid">
            {popularRoutes.map((route, index) => <a href="#booking" className="route-card reveal" key={route.slug} aria-label={t(language, "enquireFromTo", { from: localizeCity(route.from, language), to: localizeCity(route.to, language) })}><span className="route-icon" aria-hidden="true">0{index + 1} ↗</span><span className="route-label">{t(language, "popularRoute")}</span><strong>{localizeCity(route.from, language)}</strong><span className="route-arrow" aria-hidden="true">↓</span><strong>{localizeCity(route.to, language)}</strong><small>{t(language, "enquireAvailability")} <span aria-hidden="true">→</span></small></a>)}
          </div>
        </div>
      </section>

      <section className="sacred-section" id="jyotirlingas">
        <div className="container">
          <div className="sacred-heading reveal">
            <div>
              <span className="eyebrow">{t(language, "sacredEyebrowExpanded")}</span>
              <h2>{t(language, "sacredTitle")}</h2>
            </div>
            <p>{t(language, "sacredDescriptionExpanded")}</p>
          </div>
          <div className="sacred-grid reveal">
            {jyotirlingas.map((temple) => (
              <article className="sacred-card" key={temple.id}>
                <Image
                  className="sacred-image"
                  src={temple.image}
                  alt={t(language, temple.nameKey)}
                  fill
                  sizes="(max-width: 650px) 100vw, (max-width: 850px) 50vw, 34vw"
                />
                <div className="sacred-detail-frame" aria-hidden="true">
                  <Image className="sacred-detail-image" src={temple.detailImage} alt="" fill sizes="120px" />
                </div>
                <div className="sacred-shade" />
                <div className="sacred-card-copy">
                  <span className="sacred-ordinal">{t(language, "sacredStop", { number: temple.number })}</span>
                  <h3>{t(language, temple.nameKey)}</h3>
                  <p className="sacred-place">{t(language, temple.placeKey)}</p>
                  <p className="sacred-description">{t(language, temple.descriptionKey)}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="sacred-cta reveal">
            <span>{t(language, "sacredTrailExpanded")}</span>
            <a className="button button-dark" href="#booking">{t(language, "planPilgrimage")} <span aria-hidden="true">↘</span></a>
          </div>
        </div>
      </section>

      <section className="section container why-section" id="about">
        <div className="why-copy reveal"><span className="eyebrow">{t(language, "rajeWay")}</span><h2>{t(language, "simplePlanTitle")}</h2><p>{t(language, "simplePlanDescription")}</p><a className="button button-dark" href="#contact">{t(language, "getInTouch")} <span aria-hidden="true">↗</span></a></div>
        <div className="why-list reveal"><div><span>01</span><section><h3>{t(language, "simpleEnquiry")}</h3><p>{t(language, "simpleEnquiryDescription")}</p></section></div><div><span>02</span><section><h3>{t(language, "carChoices")}</h3><p>{t(language, "carChoicesDescription")}</p></section></div><div><span>03</span><section><h3>{t(language, "directConversation")}</h3><p>{t(language, "directConversationDescription")}</p></section></div></div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-content reveal">
          <div><span className="eyebrow eyebrow-light">{t(language, "letsTalkTravel")}</span><h2>{t(language, "readyWhenYouAre")}</h2><p>{t(language, "contactDescription")}</p></div>
          <div className="contact-details">
            <div><span className="contact-icon" aria-hidden="true">⌖</span><section><h3>{t(language, "serviceArea")}</h3><p>{t(language, "maharashtraIndia")}</p></section></div>
            <div><span className="contact-icon" aria-hidden="true">◉</span><section><h3>{t(language, "whatsappEnquiries")}</h3><p><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">+{WHATSAPP_NUMBER}</a></p></section></div>
            <div><span className="contact-icon" aria-hidden="true">✉</span><section><h3>Email</h3><p><a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a></p></section></div>
            <div><span className="contact-icon" aria-hidden="true">◎</span><section><h3>Instagram</h3><p><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@Dnyaneshwar.pagar.967</a></p></section></div>
            <a className="button button-primary" href="#booking">{t(language, "startBooking")} <span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
