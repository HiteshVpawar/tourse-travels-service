"use client";

import { useEffect, useRef, useState } from "react";
import { locations } from "@/data/locations";
import { cars } from "@/data/cars";
import { BUSINESS_EMAIL, INSTAGRAM_URL } from "@/lib/business";
import { createBookingMessage, openWhatsApp } from "@/lib/whatsapp";
import { getCarCopy, localizeCity } from "@/lib/i18n";
import { usePreferences } from "@/components/AppPreferences";

export default function BookingForm() {
  const { language, locale, t } = usePreferences();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [car, setCar] = useState("");
  const [travelDate, setTravelDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [travelTime, setTravelTime] = useState("");
  const [maleCount, setMaleCount] = useState("");
  const [femaleCount, setFemaleCount] = useState("");
  const [showContactOptions, setShowContactOptions] = useState(false);
  const bookButtonRef = useRef<HTMLButtonElement>(null);
  const contactDialogRef = useRef<HTMLDialogElement>(null);

  const invalidSameCity = Boolean(from && to && from === to);
  const invalidEndDate = Boolean(endDate && travelDate && endDate < travelDate);
  const canBook = Boolean(from && to && car && travelDate && travelTime && !invalidSameCity && !invalidEndDate);
  const today = new Date();
  const minimumDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const selectedCar = car ? getCarCopy(car, language).name : "";
  const formattedTravelDate = travelDate
    ? new Date(`${travelDate}T00:00:00`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })
    : "";
  const formattedEndDate = endDate
    ? new Date(`${endDate}T00:00:00`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })
    : "";
  const formattedTravelPeriod = formattedEndDate
    ? `${formattedTravelDate} – ${formattedEndDate}`
    : formattedTravelDate;
  const passengerCounts = maleCount === "" && femaleCount === ""
    ? undefined
    : { male: Number(maleCount || 0), female: Number(femaleCount || 0) };
  const bookingMessage = travelDate && travelTime
    ? createBookingMessage(localizeCity(from, language), localizeCity(to, language), selectedCar, travelDate, travelTime, endDate || undefined, passengerCounts, language)
    : "";
  const emailRoute = from && to ? ` - ${localizeCity(from, language)} → ${localizeCity(to, language)}` : "";
  const emailHref = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(t(language, "emailSubject", { route: emailRoute }))}&body=${encodeURIComponent(bookingMessage)}`;

  useEffect(() => {
    if (showContactOptions && !contactDialogRef.current?.open) {
      contactDialogRef.current?.showModal();
    }
  }, [showContactOptions]);

  function closeContactOptions() {
    setShowContactOptions(false);
    requestAnimationFrame(() => bookButtonRef.current?.focus());
  }

  return (
    <form className="booking-card" onSubmit={(event) => {
      event.preventDefault();
      if (canBook) setShowContactOptions(true);
    }}>
      <div className="booking-heading">
        <span className="eyebrow">{t(language, "bookingEyebrow")}</span>
        <h2>{t(language, "bookingTitle")}</h2>
        <p>{t(language, "bookingDescription")}</p>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>{t(language, "pickupLocation")}</span>
          <select value={from} onChange={(e) => setFrom(e.target.value)} required>
            <option value="">{t(language, "selectFrom")}</option>
            {locations.map((city) => <option key={city} value={city}>{localizeCity(city, language)}</option>)}
          </select>
        </label>

        <label className="field">
          <span>{t(language, "destination")}</span>
          <select value={to} onChange={(e) => setTo(e.target.value)} required>
            <option value="">{t(language, "selectTo")}</option>
            {locations.filter((city) => city !== from).map((city) => <option key={city} value={city}>{localizeCity(city, language)}</option>)}
          </select>
        </label>
      </div>

      <div className="form-grid booking-date-time">
        <label className="field">
          <span>{t(language, "travelDate")}</span>
          <input type="date" value={travelDate} min={minimumDate} onChange={(event) => setTravelDate(event.target.value)} required />
        </label>
        <label className="field">
          <span>{t(language, "endDate")}</span>
          <input type="date" value={endDate} min={travelDate || minimumDate} onChange={(event) => setEndDate(event.target.value)} />
        </label>
        <label className="field">
          <span>{t(language, "pickupTime")}</span>
          <input type="time" value={travelTime} onChange={(event) => setTravelTime(event.target.value)} required />
        </label>
      </div>

      {invalidSameCity && <p className="form-error">{t(language, "sameCityError")}</p>}
      {invalidEndDate && <p className="form-error">{t(language, "endDateError")}</p>}

      <div className="form-grid booking-passengers">
        <label className="field">
          <span>{t(language, "malePassengers")}</span>
          <input type="number" min="0" step="1" value={maleCount} placeholder={t(language, "count")} onChange={(event) => setMaleCount(event.target.value)} />
        </label>
        <label className="field">
          <span>{t(language, "femalePassengers")}</span>
          <input type="number" min="0" step="1" value={femaleCount} placeholder={t(language, "count")} onChange={(event) => setFemaleCount(event.target.value)} />
        </label>
      </div>

      <fieldset className="car-options">
        <legend>{t(language, "selectCar")}</legend>
        <div className="car-grid">
          {cars.map((item) => (
            <label className={`car-option ${car === item.id ? "selected" : ""}`} key={item.id}>
              <input type="radio" name="car" value={item.id} checked={car === item.id} onChange={() => setCar(item.id)} />
              <span className="car-option-icon">🚘</span>
              <span className="car-option-name">{getCarCopy(item.id, language).name}</span>
              <span className="car-option-model">{item.models}</span>
              <span className="car-option-seats">{getCarCopy(item.id, language).seats}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button ref={bookButtonRef} className="button button-whatsapp button-large" type="submit" disabled={!canBook}>
        <span aria-hidden="true">◉</span> {t(language, "bookNow")}
      </button>
      <p className="privacy-note">{t(language, "bookingNote")}</p>
      {showContactOptions && (
        <dialog
          ref={contactDialogRef}
          className="booking-dialog-backdrop"
          aria-labelledby="booking-dialog-title"
          aria-describedby="booking-dialog-description"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeContactOptions();
          }}
          onCancel={(event) => {
            event.preventDefault();
            closeContactOptions();
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") closeContactOptions();
          }}
        >
          <section className="booking-dialog">
            <button className="booking-dialog-close" type="button" onClick={closeContactOptions} aria-label={t(language, "closeOptions")}>×</button>
            <span className="eyebrow">{t(language, "tripEyebrow")}</span>
            <h2 id="booking-dialog-title">{t(language, "contactChoiceTitle")}</h2>
            <p id="booking-dialog-description">{t(language, "contactChoiceDescription")}</p>
            <div className="booking-dialog-summary">
              <span><strong>{t(language, "route")}</strong>{localizeCity(from, language)} → {localizeCity(to, language)}</span>
              <span><strong>{t(language, "car")}</strong>{selectedCar}</span>
              <span><strong>{t(language, "travelDatesTime")}</strong>{formattedTravelPeriod} {t(language, "atTime", { time: travelTime })}</span>
              <span><strong>{t(language, "passengers")}</strong>{passengerCounts ? t(language, "passengerSummary", { male: passengerCounts.male, female: passengerCounts.female, total: passengerCounts.male + passengerCounts.female }) : t(language, "notSpecified")}</span>
            </div>
            <div className="booking-contact-options">
              <button
                className="booking-contact-option whatsapp-option"
                type="button"
                onClick={() => {
                  openWhatsApp(localizeCity(from, language), localizeCity(to, language), selectedCar, travelDate, travelTime, endDate || undefined, passengerCounts, language);
                  closeContactOptions();
                }}
              >
                <span aria-hidden="true">◉</span>
                <strong>WhatsApp</strong>
                <small>{t(language, "whatsappDetail")}</small>
              </button>
              <a className="booking-contact-option instagram-option" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
                <span aria-hidden="true">◎</span>
                <strong>Instagram</strong>
                <small>{t(language, "instagramDetail")}</small>
              </a>
              <a className="booking-contact-option email-option" href={emailHref}>
                <span aria-hidden="true">✉</span>
                <strong>Email</strong>
                <small>{t(language, "emailDetail")}</small>
              </a>
            </div>
            <p className="booking-dialog-note">{t(language, "instagramNote")}</p>
          </section>
        </dialog>
      )}
    </form>
  );
}
