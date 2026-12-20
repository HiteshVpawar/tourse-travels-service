import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { popularRoutes } from "@/data/routes";
import BookingForm from "@/components/BookingForm";

export function generateStaticParams() {
  return popularRoutes.map((route) => ({ route: route.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ route: string }> }): Promise<Metadata> {
  const { route: slug } = await params;
  const route = popularRoutes.find((item) => item.slug === slug);
  if (!route) return {};
  return { title: route.keyword, description: `Enquire about a ${route.keyword} with Maharashtra Tour & Travels. Choose your car and contact the team on WhatsApp.` };
}

export default async function RouteLandingPage({ params }: { params: Promise<{ route: string }> }) {
  const { route: slug } = await params;
  const route = popularRoutes.find((item) => item.slug === slug);
  if (!route) notFound();
  return <><section className="route-landing container"><span className="eyebrow">MAHARASHTRA TAXI SERVICE</span><h1>{route.keyword}</h1><p>Planning a journey from {route.from} to {route.to}? Select your preferred car and send an enquiry directly to Maharashtra Tour & Travels on WhatsApp.</p><div className="route-facts"><span>Pickup <strong>{route.from}</strong></span><span>Destination <strong>{route.to}</strong></span><span>Booking <strong>WhatsApp enquiry</strong></span></div><Link className="button button-dark" href="/#booking">Enquire about this route ↓</Link></section><section className="booking-section container"><BookingForm /></section></>;
}
