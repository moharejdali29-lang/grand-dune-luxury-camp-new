import type { Locale } from "@/i18n";

export const SITE_URL = "https://grandduneluxurycamp.com";
export const SITE_NAME = "Grand Dune Luxury Camp";

export const PHONE_DISPLAY = "+212 651 398 214";
export const PHONE_RAW = "+212651398214";
export const WHATSAPP_NUMBER = "212651398214";
export const EMAIL = "moharejdali29@gmail.com";

/** Real Google Maps query for the camp in Merzouga / Erg Chebbi. */
export const MAPS_QUERY =
  "Grand Dune Luxury Camp, Merzouga, Erg Chebbi, Morocco";
export const MAPS_EMBED_SRC = `https://www.google.com/maps?q=${encodeURIComponent(
  MAPS_QUERY,
)}&hl=en&z=12&output=embed`;
export const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  MAPS_QUERY,
)}`;

export type PageKey =
  | "home"
  | "accommodation"
  | "experiences"
  | "transfer"
  | "weddings"
  | "contact";

export const PAGES: { key: PageKey; href: string }[] = [
  { key: "home", href: "/" },
  { key: "accommodation", href: "/accommodation" },
  { key: "experiences", href: "/experiences" },
  { key: "transfer", href: "/errachidia-to-merzouga-transfer" },
  { key: "weddings", href: "/weddings-events" },
  { key: "contact", href: "/contact" },
];

export function localisedPath(locale: Locale, href: string): string {
  const clean = href === "/" ? "" : href;
  return `/${locale}${clean}`;
}

export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function mailtoLink(subject: string, body?: string): string {
  const params = new URLSearchParams({ subject });
  if (body) params.set("body", body);
  return `mailto:${EMAIL}?${params.toString()}`;
}

/** Default WhatsApp message used by the site-wide CTA buttons. */
export function defaultWhatsAppMessage(): string {
  return `Hello ${SITE_NAME}, I would like to book a stay in Merzouga. My dates are:`;
}

export function telLink(): string {
  return `tel:${PHONE_RAW}`;
}
