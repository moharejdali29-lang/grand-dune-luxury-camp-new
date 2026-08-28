import type { Metadata } from "next";
import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/components/Reveal";
import { Container, Eyebrow, MapEmbed, Photo, SectionTitle } from "@/components/ui";
import { MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { buildMetadata, JsonLd } from "@/lib/seo";
import {
  EMAIL,
  MAPS_LINK,
  localisedPath,
  mailtoLink,
  telLink,
  whatsappLink,
  defaultWhatsAppMessage,
} from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ tent?: string }>;
};

const PATHNAME = "/contact";

const TENT_TO_OPTION: Record<string, string> = {
  "double-1": "double",
  "double-2": "double",
  double: "double",
  single: "single",
  triple: "triple",
  quadruple: "quadruple",
  five: "five",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale: isLocale(locale) ? locale : "en",
    pathname: PATHNAME,
    title: dict.seo.contact.title,
    description: dict.seo.contact.description,
    image: "/images/camp-lights-evening.jpeg",
    imageAlt: "Camp lights glowing after sunset at Grand Dune Luxury Camp in Merzouga",
  });
}

export default async function ContactPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const query = await searchParams;
  const dict = getDictionary(locale);
  const lang: Locale = isLocale(locale) ? locale : "en";
  const initialAccommodation = TENT_TO_OPTION[query.tent ?? ""] ?? "any";

  const channels = [
    {
      Icon: WhatsAppIcon,
      title: dict.business.phoneDisplay,
      note: dict.contact.whatsappNote,
      href: whatsappLink(defaultWhatsAppMessage()),
      external: true,
    },
    {
      Icon: MailIcon,
      title: EMAIL,
      note: dict.contact.emailNote,
      href: mailtoLink("Grand Dune Luxury Camp — booking enquiry"),
      external: false,
    },
    {
      Icon: PhoneIcon,
      title: dict.business.phoneDisplay,
      note: dict.contact.phoneNote,
      href: telLink(),
      external: false,
    },
    {
      Icon: MapPinIcon,
      title: dict.business.addressLine,
      note: dict.footer.mapNote,
      href: MAPS_LINK,
      external: true,
    },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: dict.business.name,
          description:
            "Luxury desert camp with private tents in Merzouga, Erg Chebbi, Morocco.",
          url: `${localisedPath(lang, "/contact")}`,
          telephone: dict.business.phoneRaw,
          email: EMAIL,
          priceRange: dict.business.priceRange,
          image: `${MAPS_LINK}`,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Merzouga",
            addressRegion: dict.business.region,
            addressCountry: "MA",
          },
          geo: { "@type": "GeoCoordinates", latitude: 31.0989, longitude: -3.9794 },
        }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-brown pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div className="absolute inset-0">
          <Photo
            src="/images/camp-lights-evening.jpeg"
            alt="Camp lights glowing after sunset at Grand Dune Luxury Camp in Merzouga, Erg Chebbi"
            ratio="auto"
            className="h-full w-full"
            sizes="100vw"
            priority
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-brown/82" />
        <Container className="relative">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-sand">{dict.contact.eyebrow}</p>
            <h1 className="mt-6 font-display text-[2.5rem] leading-[1.02] text-paper sm:text-[3.6rem] lg:text-[4.2rem]">
              {dict.contact.h1}
            </h1>
            <p className="mt-7 max-w-2xl text-[0.9375rem] leading-relaxed text-paper/80">
              {dict.contact.heroText}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* BOOKING FORM + DIRECT CONTACT */}
      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
            <Reveal>
              <Eyebrow>{dict.contact.formTitle}</Eyebrow>
              <h2 className="mt-5 font-display text-[2.1rem] leading-tight text-brown sm:text-[2.5rem]">
                {dict.contact.formTitle}
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
                {dict.contact.formText}
              </p>
              <div className="mt-9">
                <BookingForm dict={dict} locale={lang} initialAccommodation={initialAccommodation} />
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="border border-line bg-cream p-7">
                <h2 className="font-display text-[1.6rem] leading-tight text-brown">
                  {dict.contact.directTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{dict.contact.directText}</p>

                <ul className="mt-8 space-y-px border-y border-line bg-line">
                  {channels.map((channel) => (
                    <li key={channel.note} className="bg-cream">
                      <a
                        href={channel.href}
                        {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-start gap-4 py-5 transition-colors hover:bg-paper"
                      >
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center border border-gold/30 text-gold-deep">
                          <channel.Icon className="h-4 w-4" />
                        </span>
                        <span>
                          <span className="block break-all text-sm text-brown transition-colors group-hover:text-gold-deep">
                            {channel.title}
                          </span>
                          <span className="mt-1 block text-xs leading-relaxed text-muted">
                            {channel.note}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-line pt-6">
                  <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-muted">
                    {dict.contact.hoursTitle}
                  </p>
                  <p className="mt-2 text-sm text-brown">{dict.contact.hoursText}</p>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* MAP */}
      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16">
            <Reveal>
              <Eyebrow>{dict.contact.mapTitle}</Eyebrow>
              <SectionTitle
                a={dict.home.locationTitleA}
                b={dict.home.locationTitleB}
                className="mt-6"
              />
              <p className="mt-7 text-[0.9375rem] leading-relaxed text-muted">
                {dict.contact.mapText}
              </p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
                {dict.home.locationText}
              </p>
              <ul className="mt-8 space-y-3 text-sm text-brown-soft">
                <li className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {dict.business.addressLine}
                </li>
                <li className="flex items-start gap-3">
                  <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {dict.business.phoneDisplay}
                </li>
                <li className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="break-all">{EMAIL}</span>
                </li>
              </ul>
            </Reveal>
            <Reveal delay={110}>
              <MapEmbed title={dict.contact.mapTitle} />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
