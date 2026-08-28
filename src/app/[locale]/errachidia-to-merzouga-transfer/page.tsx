import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { CtaButton, Container, Eyebrow, FaqList, Photo, SectionTitle } from "@/components/ui";
import { CheckIcon, CompassIcon, DuneIcon, MapPinIcon, UsersIcon } from "@/components/Icons";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { buildMetadata, JsonLd } from "@/lib/seo";
import { localisedPath, whatsappLink, defaultWhatsAppMessage } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

const PATHNAME = "/errachidia-to-merzouga-transfer";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale: isLocale(locale) ? locale : "en",
    pathname: PATHNAME,
    title: dict.seo.transfer.title,
    description: dict.seo.transfer.description,
    image: "/images/camp-tents-dusk.jpeg",
    imageAlt: "Luxury desert camp tents at dusk in Merzouga, reached by private transfer from Errachidia",
  });
}

export default async function TransferPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const lang: Locale = isLocale(locale) ? locale : "en";
  const t = dict.transfer;

  const facts = [
    { label: t.distance, value: t.distanceValue },
    { label: t.duration, value: t.durationValue },
    { label: t.vehicle, value: t.vehicleValue },
    { label: t.service, value: t.serviceValue },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: t.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Private airport transfer",
          name: t.h1,
          description: t.heroText,
          areaServed: [
            { "@type": "City", name: "Errachidia" },
            { "@type": "City", name: "Merzouga" },
          ],
          provider: {
            "@type": "LodgingBusiness",
            name: dict.business.name,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Merzouga",
              addressRegion: dict.business.region,
              addressCountry: "MA",
            },
            telephone: dict.business.phoneRaw,
          },
        }}
      />

      {/* 1 — HERO */}
      <section className="relative isolate overflow-hidden bg-brown pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div className="absolute inset-0">
          <Photo
            src="/images/camp-tents-dusk.jpeg"
            alt="Luxury desert camp tents at dusk in Merzouga, reached by private transfer from Errachidia Airport"
            ratio="auto"
            className="h-full w-full"
            sizes="100vw"
            priority
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-brown/82" />
        <Container className="relative">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-sand">{t.eyebrow}</p>
            <h1 className="mt-6 font-display text-[2.5rem] leading-[1.02] text-paper sm:text-[3.6rem] lg:text-[4.4rem]">
              {t.h1}
            </h1>
            <p className="mt-7 max-w-2xl text-[0.9375rem] leading-relaxed text-paper/80">
              {t.heroText}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CtaButton href={localisedPath(lang, "/contact")} variant="sand">
                {dict.ui.contactForQuote}
              </CtaButton>
              <CtaButton href={whatsappLink(defaultWhatsAppMessage())} variant="ghost-light" arrow={false}>
                {dict.ui.whatsappUs}
              </CtaButton>
            </div>
          </Reveal>

          <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-px border border-paper/15 bg-paper/15 sm:grid-cols-4">
            {facts.map((fact) => (
              <div key={fact.label} className="bg-brown/70 px-5 py-5 backdrop-blur-sm">
                <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-sand">
                  {fact.label}
                </dt>
                <dd className="mt-2 font-display text-lg leading-snug text-paper">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* 2 — PRIVATE TRANSFER */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <Eyebrow>{t.s2Eyebrow}</Eyebrow>
              <SectionTitle a={t.s2TitleA} b={t.s2TitleB} className="mt-6" />
            </Reveal>
            <Reveal delay={110}>
              <p className="text-[0.9375rem] leading-relaxed text-muted">{t.s2P1}</p>
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">{t.s2P2}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3 — AIRPORT TO MERZOUGA */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal>
              <Photo
                src="/images/hero-camp-sunset.jpeg"
                alt="Grand Dune Luxury Camp beside the red Erg Chebbi dunes at sunset, the destination of the Errachidia to Merzouga transfer"
                ratio="4/3"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
            <Reveal delay={110}>
              <Eyebrow>{t.s3Eyebrow}</Eyebrow>
              <SectionTitle a={t.s3TitleA} b={t.s3TitleB} className="mt-6" />
              <p className="mt-7 text-[0.9375rem] leading-relaxed text-muted">{t.s3P1}</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{t.s3P2}</p>
              <ul className="mt-8 space-y-3">
                {t.s3List.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-brown-soft">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 4 — WHY CHOOSE */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <Reveal>
            <Eyebrow>{t.s4Eyebrow}</Eyebrow>
            <SectionTitle a={t.s4TitleA} b={t.s4TitleB} className="mt-6 max-w-2xl" />
          </Reveal>
          <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {t.s4.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 70} className="bg-paper p-8">
                <span className="text-[0.625rem] tracking-[0.24em] text-gold">0{i + 1}</span>
                <h3 className="mt-4 font-display text-[1.5rem] leading-snug text-brown">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 5 — AIRPORT TO GRAND DUNE */}
      <section className="grain relative overflow-hidden bg-brown py-20 text-paper sm:py-28">
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal>
              <Eyebrow tone="light">{t.s5Eyebrow}</Eyebrow>
              <SectionTitle a={t.s5TitleA} b={t.s5TitleB} tone="light" className="mt-6" />
              <p className="mt-7 text-[0.9375rem] leading-relaxed text-paper/75">{t.s5P1}</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-paper/75">{t.s5P2}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <CtaButton href={localisedPath(lang, "/contact")} variant="sand">
                  {dict.ui.contactForQuote}
                </CtaButton>
              </div>
            </Reveal>
            <Reveal delay={110}>
              <Photo
                src="/images/camp-lights-evening.jpeg"
                alt="Camp lights glowing after sunset at Grand Dune Luxury Camp, the end point of the private transfer from Errachidia"
                ratio="4/3"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 6 — HOW IT WORKS */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <Reveal>
            <Eyebrow>{t.s6Eyebrow}</Eyebrow>
            <SectionTitle a={t.s6TitleA} b={t.s6TitleB} className="mt-6" />
          </Reveal>
          <ol className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {t.s6.map((step, i) => (
              <Reveal as="li" key={step.step} delay={i * 90} className="bg-cream p-8">
                <span className="font-display text-[2.4rem] leading-none text-gold/50">
                  {step.step}
                </span>
                <h3 className="mt-4 font-display text-[1.4rem] leading-snug text-brown">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* 7 — TRANSFER DETAILS */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <Eyebrow>{t.s7Eyebrow}</Eyebrow>
              <SectionTitle a={t.s7TitleA} b={t.s7TitleB} className="mt-6" />
              <div className="mt-8 space-y-3 text-sm text-muted">
                <p className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {dict.business.addressLine}
                </p>
                <p className="flex items-start gap-3">
                  <UsersIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {dict.business.phoneDisplay}
                </p>
                <p className="flex items-start gap-3">
                  <DuneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {t.priceNote}
                </p>
              </div>
              <div className="mt-9">
                <CtaButton href={localisedPath(lang, "/contact")} variant="primary">
                  {dict.ui.contactForQuote}
                </CtaButton>
              </div>
            </Reveal>

            <Reveal delay={110}>
              <dl className="divide-y divide-line border-y border-line">
                {t.s7.map((row) => (
                  <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
                    <dt className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">
                      {row.label}
                    </dt>
                    <dd className="text-sm text-brown">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 8 — FAQ */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
            <Reveal>
              <Eyebrow>{t.faqEyebrow}</Eyebrow>
              <SectionTitle a={t.faqTitleA} b={t.faqTitleB} className="mt-6" />
            </Reveal>
            <Reveal delay={100}>
              <FaqList items={t.faq} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 9 — FINAL CTA */}
      <section className="bg-brown py-24 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sand/40 text-sand">
              <CompassIcon className="h-5 w-5" />
            </span>
            <SectionTitle a={t.ctaTitleA} b={t.ctaTitleB} tone="light" className="mt-7" />
            <p className="mt-7 text-[0.9375rem] leading-relaxed text-paper/75">{t.ctaText}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <CtaButton href={localisedPath(lang, "/contact")} variant="sand">
                {dict.ui.bookYourStay}
              </CtaButton>
              <CtaButton href={whatsappLink(defaultWhatsAppMessage())} variant="ghost-light" arrow={false}>
                {dict.ui.whatsappUs}
              </CtaButton>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
