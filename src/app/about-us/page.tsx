import type { Metadata } from "next";
import { BUSINESS_NAME } from "@/lib/business";
import { AboutPageContent } from "@/components/LocalizedPageContent";

export const metadata: Metadata = { title: "About Us", description: `Learn about ${BUSINESS_NAME} and its travel enquiry services.` };
export default function AboutPage() {
  return <AboutPageContent />;
}
