import Link from "next/link";
import type { Dictionary, Locale } from "@/i18n";
import {
  EMAIL,
  PAGES,
  localisedPath,
  mailtoLink,
  telLink,
  whatsappLink,
  defaultWhatsAppMessage,
} from "@/lib/site";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export function Footer({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative overflow-hidden bg-brown text-paper/75">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sand/50 to-transparent"
      />
      <div className="relative mx-auto w-full max-w-[1240px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <p className="font-display text-[1.75rem] leading-none text-paper">
              {dict.business.name}
            </p>
            <p className="mt-2 text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-sand">
              {dict.business.kicker}
            </p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed">{dict.footer.blurb}</p>
            <p className="mt-6 flex items-start gap-2.5 text-sm">
              <MapPinIcon className="mt-0.5 h-4 w-4 text-sand" />
              <span>{dict.business.addressLine}</span>
            </p>
          </div>

          <nav aria-label={dict.footer.exploreTitle}>
            <h2 className="eyebrow text-sand">{dict.footer.exploreTitle}</h2>
            <ul className="mt-6 space-y-3">
              {PAGES.map((page) => (
                <li key={page.key}>
                  <Link
                    href={localisedPath(locale, page.href)}
                    className="text-sm transition-colors hover:text-paper"
                  >
                    {dict.nav[page.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-sand">{dict.footer.legalTitle}</h2>
            <ul className="mt-6 space-y-3">
              <li>
                <Link
                  href={localisedPath(locale, "/privacy-policy")}
                  className="text-sm transition-colors hover:text-paper"
                >
                  {dict.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href={localisedPath(locale, "/booking-information")}
                  className="text-sm transition-colors hover:text-paper"
                >
                  {dict.footer.terms}
                </Link>
              </li>
            </ul>
            <h2 className="eyebrow mt-10 text-sand">{dict.footer.locationTitle}</h2>
            <p className="mt-5 text-sm leading-relaxed">{dict.footer.mapNote}</p>
          </div>

          <div>
            <h2 className="eyebrow text-sand">{dict.footer.contactTitle}</h2>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={whatsappLink(defaultWhatsAppMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-sm transition-colors hover:text-paper"
                >
                  <WhatsAppIcon className="h-4 w-4 text-sand" />
                  {dict.business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={telLink()}
                  className="flex items-center gap-3 text-sm transition-colors hover:text-paper"
                >
                  <PhoneIcon className="h-4 w-4 text-sand" />
                  {dict.business.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={mailtoLink("Grand Dune Luxury Camp — enquiry")}
                  className="flex items-center gap-3 break-all text-sm transition-colors hover:text-paper"
                >
                  <MailIcon className="h-4 w-4 shrink-0 text-sand" />
                  {EMAIL}
                </a>
              </li>
            </ul>
            <Link
              href={localisedPath(locale, "/contact")}
              className="mt-8 inline-block bg-sand px-6 py-3 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-brown transition-colors hover:bg-paper"
            >
              {dict.ui.bookYourStay}
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-paper/15 pt-7 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {dict.business.name}. {dict.footer.rights}
          </p>
          <p className="uppercase tracking-[0.2em]">Merzouga · Erg Chebbi · Sahara · Morocco</p>
        </div>
      </div>
    </footer>
  );
}
