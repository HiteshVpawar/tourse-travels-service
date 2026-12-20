export default function WhatsAppFloat() {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
  const href = phone && !phone.includes("XXXXXXXXXX") ? `https://wa.me/${phone}` : "/#booking";
  return <a className="whatsapp-float" href={href} target={href === "/#booking" ? undefined : "_blank"} rel="noreferrer" aria-label="Contact us on WhatsApp">◉</a>;
}
