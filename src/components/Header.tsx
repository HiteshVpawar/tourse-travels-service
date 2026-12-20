import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="Maharashtra Tour and Travels home">
          <span className="brand-mark">MT</span>
          <span className="brand-copy"><strong>MAHARASHTRA</strong><small>TOUR & TRAVELS</small></span>
        </Link>
        <nav className="main-nav">
          <Link href="/">Home</Link>
          <Link href="/our-cars">Our Cars</Link>
          <Link href="/routes">Routes</Link>
          <Link href="/about-us">About Us</Link>
          <Link href="/contact-us">Contact</Link>
        </nav>
        <a className="nav-cta" href="/#booking">Book a Cab <span>↗</span></a>
      </div>
    </header>
  );
}
