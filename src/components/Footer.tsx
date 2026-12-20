import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link href="/" className="brand footer-brand"><span className="brand-mark">MT</span><span className="brand-copy"><strong>MAHARASHTRA</strong><small>TOUR & TRAVELS</small></span></Link>
          <p>Comfortable journeys across Maharashtra. Contact us on WhatsApp for fares and availability.</p>
        </div>
        <div><h3>Quick links</h3><Link href="/our-cars">Our Cars</Link><Link href="/routes">Popular Routes</Link><Link href="/about-us">About Us</Link><Link href="/contact-us">Contact Us</Link></div>
        <div><h3>Booking</h3><a href="/#booking">Book a Taxi</a><p>WhatsApp number will be updated before launch.</p></div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} Maharashtra Tour & Travels. All rights reserved.</div>
    </footer>
  );
}
