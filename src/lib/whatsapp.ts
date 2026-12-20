export function openWhatsApp(from: string, to: string, car: string) {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");

  if (!phone || phone.includes("XXXXXXXXXX")) {
    alert("WhatsApp number is not configured yet. Please add it to .env.local.");
    return;
  }

  const message = [
    "Hello Maharashtra Tour & Travels!",
    "",
    "I want to enquire about a taxi booking.",
    `Pickup Location: ${from}`,
    `Destination: ${to}`,
    `Selected Car: ${car}`,
    "",
    "Please share the fare and availability.",
    "Thank you."
  ].join("\n");

  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer"
  );
}
