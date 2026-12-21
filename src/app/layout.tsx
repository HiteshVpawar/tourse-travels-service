import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import AppPreferences from "@/components/AppPreferences";
import { BUSINESS_NAME } from "@/lib/business";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BUSINESS_NAME} | Taxi and Outstation Cabs`,
    template: `%s | ${BUSINESS_NAME}`
  },
  description: `Book comfortable taxi and outstation cab services across Maharashtra with ${BUSINESS_NAME}. Choose your pickup, destination, car, date and time, then enquire directly on WhatsApp.`,
  openGraph: {
    title: BUSINESS_NAME,
    description: `Comfortable journeys across Maharashtra with ${BUSINESS_NAME}.`,
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AppPreferences>
          <Header />
          <main>{children}</main>
          <Footer />
          <ScrollReveal />
          <WhatsAppFloat />
        </AppPreferences>
      </body>
    </html>
  );
}
