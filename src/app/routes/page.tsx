import type { Metadata } from "next";
import Link from "next/link";
import { popularRoutes } from "@/data/routes";
export const metadata: Metadata = { title: "Popular Maharashtra Taxi Routes", description: "Explore popular intercity taxi routes across Maharashtra and enquire through WhatsApp." };
export default function RoutesPage() {
  return <section className="page-hero container"><span className="eyebrow">POPULAR ROUTES</span><h1>Explore Maharashtra, city by city</h1><p>These are sample popular routes. Contact us to confirm service availability for your journey.</p><div className="route-list">{popularRoutes.map(route => <Link href={`/${route.slug}`} key={route.slug} className="route-row"><span>{route.from} <b>→</b> {route.to}</span><small>{route.keyword}</small><strong>View route ↗</strong></Link>)}</div></section>;
}
