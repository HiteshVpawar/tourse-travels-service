const configuredWhatsAppNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

export const BUSINESS_NAME = "Raje Tours & Travels";
export const WHATSAPP_NUMBER =
  configuredWhatsAppNumber && !/X/i.test(configuredWhatsAppNumber)
    ? configuredWhatsAppNumber.replace(/\D/g, "")
    : "917721058453";
export const BUSINESS_EMAIL = "Pagardnyaneshwar220@gmail.com";
export const INSTAGRAM_URL = "https://www.instagram.com/Dnyaneshwar.pagar.967/";
