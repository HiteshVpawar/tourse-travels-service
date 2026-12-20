import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Maharashtra Tour & Travels | Taxi and Outstation Cabs",
    template: "%s | Maharashtra Tour & Travels"
  },
  description: "Book comfortable taxi and outstation cab services across Maharashtra. Choose your pickup, destination and car, then enquire directly on WhatsApp.",
  openGraph: {
    title: "Maharashtra Tour & Travels",
    description: "Comfortable journeys across Maharashtra.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
