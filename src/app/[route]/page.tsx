import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { popularRoutes } from "@/data/routes";
import { BUSINESS_NAME } from "@/lib/business";
import { RouteLandingContent } from "@/components/LocalizedPageContent";

export function generateStaticParams() {
  return popularRoutes.map((route) => ({ route: route.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ route: string }> }): Promise<Metadata> {
  const { route: slug } = await params;
  const route = popularRoutes.find((item) => item.slug === slug);
  if (!route) return {};
  return { title: route.keyword, description: `Enquire about a ${route.keyword} with ${BUSINESS_NAME}. Choose your car and travel time, then contact the team on WhatsApp.` };
}

export default async function RouteLandingPage({ params }: { params: Promise<{ route: string }> }) {
  const { route: slug } = await params;
  const route = popularRoutes.find((item) => item.slug === slug);
  if (!route) notFound();
  return <RouteLandingContent route={route} />;
}
