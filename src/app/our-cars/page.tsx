import type { Metadata } from "next";
import { CarsPageContent } from "@/components/LocalizedPageContent";
export const metadata: Metadata = { title: "Our Cars", description: "Explore car categories available for Maharashtra taxi and outstation travel enquiries." };
export default function CarsPage() {
  return <CarsPageContent />;
}
