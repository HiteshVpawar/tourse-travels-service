"use client";

import { useState } from "react";
import { locations } from "@/data/locations";
import { cars } from "@/data/cars";
import { openWhatsApp } from "@/lib/whatsapp";

export default function BookingForm() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [car, setCar] = useState("");

  const invalidSameCity = Boolean(from && to && from === to);
  const canBook = Boolean(from && to && car && !invalidSameCity);

  return (
    <form className="booking-card" onSubmit={(event) => {
      event.preventDefault();
      if (canBook) openWhatsApp(from, to, car);
    }}>
      <div className="booking-heading">
        <span className="eyebrow">START YOUR JOURNEY</span>
        <h2>Where would you like to go?</h2>
        <p>Choose your route and preferred car. We’ll connect you on WhatsApp.</p>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Pickup location</span>
          <select value={from} onChange={(e) => setFrom(e.target.value)} required>
            <option value="">Select FROM city</option>
            {locations.map((city) => <option key={city} value={city}>{city}</option>)}
          </select>
        </label>

        <label className="field">
          <span>Destination</span>
          <select value={to} onChange={(e) => setTo(e.target.value)} required>
            <option value="">Select TO city</option>
            {locations.filter((city) => city !== from).map((city) => <option key={city} value={city}>{city}</option>)}
          </select>
        </label>
      </div>

      {invalidSameCity && <p className="form-error">Pickup and destination must be different.</p>}

      <fieldset className="car-options">
        <legend>Select your car</legend>
        <div className="car-grid">
          {cars.map((item) => (
            <label className={`car-option ${car === item.id ? "selected" : ""}`} key={item.id}>
              <input type="radio" name="car" value={item.id} checked={car === item.id} onChange={() => setCar(item.id)} />
              <span className="car-option-icon">🚘</span>
              <span className="car-option-name">{item.name}</span>
              <span className="car-option-model">{item.models}</span>
              <span className="car-option-seats">{item.seats}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button className="button button-whatsapp button-large" type="submit" disabled={!canBook}>
        <span aria-hidden="true">◉</span> Book Now on WhatsApp
      </button>
      <p className="privacy-note">No online payment required. Your WhatsApp app will open with your enquiry.</p>
    </form>
  );
}
