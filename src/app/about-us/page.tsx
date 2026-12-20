import type { Metadata } from "next";
export const metadata: Metadata = { title: "About Us", description: "Learn about Maharashtra Tour & Travels and its travel enquiry services." };
export default function AboutPage() {
  return <section className="page-hero container narrow"><span className="eyebrow">ABOUT THE COMPANY</span><h1>Making Maharashtra journeys easier</h1><p>Maharashtra Tour & Travels helps customers enquire about taxi journeys across Maharashtra. Our simple booking experience lets you choose your route and preferred car, then connect directly with our team on WhatsApp.</p><div className="about-panel"><h2>Our approach</h2><p>Clear communication, convenient vehicle choices and a straightforward enquiry process. We aim to make planning your next journey easier.</p><p><strong>Note:</strong> Replace this sample introduction with the company’s verified history, service details and business information before publishing.</p></div></section>;
}
