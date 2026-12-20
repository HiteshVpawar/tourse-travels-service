import Link from "next/link";
export default function NotFound() { return <section className="page-hero container narrow"><span className="eyebrow">404</span><h1>Page not found</h1><p>The page you’re looking for may have moved.</p><Link className="button button-dark" href="/">Back to homepage</Link></section>; }
