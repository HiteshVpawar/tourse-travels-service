import type { Metadata } from "next";
import { RoutesPageContent } from "@/components/LocalizedPageContent";
export const metadata: Metadata = { title: "Popular Maharashtra Taxi Routes", description: "Explore popular intercity taxi routes across Maharashtra and enquire through WhatsApp." };
export default function RoutesPage() {
  return <RoutesPageContent />;
}
