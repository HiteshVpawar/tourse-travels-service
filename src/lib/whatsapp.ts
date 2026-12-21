import { BUSINESS_NAME, WHATSAPP_NUMBER } from "@/lib/business";
import { type Language, localeForLanguage, translate } from "@/lib/i18n";

export type PassengerCounts = { male: number; female: number };

function formatTravelDate(date: string, language: Language) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(localeForLanguage[language], {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}

export function createBookingMessage(
  from: string,
  to: string,
  car: string,
  travelDate: string,
  travelTime: string,
  endDate?: string,
  passengers?: PassengerCounts,
  language: Language = "en"
) {
  const message = [
    translate(language, "whatsappGreeting", { business: BUSINESS_NAME }),
    "",
    translate(language, "bookingEnquiry"),
    translate(language, "pickupMessage", { location: from }),
    translate(language, "destinationMessage", { location: to }),
    translate(language, "selectedCarMessage", { car }),
    translate(language, "travelDateMessage", { date: formatTravelDate(travelDate, language) }),
    ...(endDate ? [translate(language, "endDateMessage", { date: formatTravelDate(endDate, language) })] : []),
    ...(passengers
      ? [
          translate(language, "maleMessage", { count: passengers.male }),
          translate(language, "femaleMessage", { count: passengers.female }),
          translate(language, "totalMessage", { count: passengers.male + passengers.female })
        ]
      : []),
    translate(language, "pickupTimeMessage", { time: travelTime }),
    "",
    translate(language, "fareAvailability"),
    translate(language, "thankYou")
  ].join("\n");

  return message;
}

export function openWhatsApp(
  from: string,
  to: string,
  car: string,
  travelDate: string,
  travelTime: string,
  endDate?: string,
  passengers?: PassengerCounts,
  language: Language = "en"
) {
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(createBookingMessage(from, to, car, travelDate, travelTime, endDate, passengers, language))}`,
    "_blank",
    "noopener,noreferrer"
  );
}
