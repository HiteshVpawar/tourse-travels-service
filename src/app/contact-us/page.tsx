import type { Metadata } from "next";
import { BUSINESS_NAME } from "@/lib/business";
import { ContactPageContent } from "@/components/LocalizedPageContent";

export const metadata: Metadata = { title: "Contact Us", description: `Contact ${BUSINESS_NAME} for taxi route, fare and availability enquiries.` };
export default function ContactPage() {
  return <ContactPageContent />;
}
