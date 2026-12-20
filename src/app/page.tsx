import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import { popularRoutes } from "@/data/routes";
import { cars } from "@/data/cars";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow eyebrow-light">YOUR JOURNEY, OUR PRIORITY</span>
            <h1>Discover Maharashtra.<br /><em>Travel comfortably.</em></h1>
            <p>Reliable taxi journeys for family trips, business travel and outstation adventures across Maharashtra.</p>
            <div className="hero-points"><span>✓ Easy WhatsApp booking</span><span>✓ Multiple car choices</span><span>✓ Friendly travel support</span></div>
            <a className="button button-primary" href="#booking">Plan your journey <span>↓</span></a>
          </div>
        </div>
        <div className="hero-stamp"><strong>MH</strong><span>EXPLORE<br />MORE</span></div>
      </section>

      <section className="booking-section container" id="booking"><BookingForm /></section>

      <section className="section container">
        <div className="section-heading"><div><span className="eyebrow">TRAVEL YOUR WAY</span><h2>Choose the right ride</h2></div><Link className="text-link" href="/our-cars">Explore all cars ↗</Link></div>
        <div className="feature-grid">
          {cars.map((car, index) => <article className="feature-card" key={car.id}><div className="feature-number">0{index + 1}</div><div className="feature-car">🚙</div><h3>{car.name}</h3><p>{car.models} · {car.seats}</p><small>{car.description}</small></article>)}
        </div>
      </section>

      <section className="routes-band">
        <div className="container">
          <div className="section-heading"><div><span className="eyebrow eyebrow-light">POPULAR JOURNEYS</span><h2>Where will you go next?</h2></div><Link className="text-link light-link" href="/routes">View all routes ↗</Link></div>
          <div className="route-grid">
            {popularRoutes.slice(0, 4).map((route) => <Link href={`/${route.slug}`} className="route-card" key={route.slug}><span className="route-icon">↗</span><span className="route-label">POPULAR ROUTE</span><strong>{route.from}</strong><span className="route-arrow">↓</span><strong>{route.to}</strong><small>Enquire for availability</small></Link>)}
          </div>
        </div>
      </section>

      <section className="section container why-section">
        <div className="why-copy"><span className="eyebrow">THE MAHARASHTRA WAY</span><h2>Good journeys begin with a simple plan.</h2><p>Tell us where you’re travelling from, where you want to go and which car suits your trip. We’ll continue the conversation on WhatsApp.</p><Link className="button button-dark" href="/about-us">Know more about us ↗</Link></div>
        <div className="why-list"><div><span>01</span><section><h3>Simple enquiry</h3><p>Share your route and car preference in a few clicks.</p></section></div><div><span>02</span><section><h3>Car choices</h3><p>Choose from practical vehicle categories for your journey.</p></section></div><div><span>03</span><section><h3>Direct conversation</h3><p>Discuss fare and availability directly with the travel team.</p></section></div></div>
      </section>
    </>
  );
}
