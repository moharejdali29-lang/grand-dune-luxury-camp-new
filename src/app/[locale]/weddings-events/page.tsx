import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { CtaButton, Container, Eyebrow, Photo, Rule, SectionTitle } from "@/components/ui";
import { CheckIcon, DuneIcon, QuoteIcon } from "@/components/Icons";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { buildMetadata, JsonLd } from "@/lib/seo";
import { EMAIL, localisedPath, mailtoLink, whatsappLink, defaultWhatsAppMessage } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

const PATHNAME = "/weddings-events";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale: isLocale(locale) ? locale : "en",
    pathname: PATHNAME,
    title: dict.seo.weddings.title,
    description: dict.seo.weddings.description,
    image: "/images/camp-lights-evening.jpeg",
    imageAlt: "Camp lights glowing after sunset at Grand Dune Luxury Camp, Merzouga — a luxury desert wedding setting",
  });
}

export default async function WeddingsPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const lang: Locale = isLocale(locale) ? locale : "en";
  const w = dict.weddings;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Desert weddings and special events",
          name: w.h1,
          description: w.heroText,
          areaServed: { "@type": "Place", name: "Merzouga, Erg Chebbi, Morocco" },
          provider: {
            "@type": "LodgingBusiness",
            name: dict.business.name,
            telephone: dict.business.phoneRaw,
            email: EMAIL,
            address: {
              "@type": "PostalAddress",
              addressLocality: "Merzouga",
              addressRegion: dict.business.region,
              addressCountry: "MA",
            },
          },
        }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-brown pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div className="absolute inset-0">
          <Photo
            src="/images/camp-lights-evening.jpeg"
            alt="Camp lights glowing after sunset at Grand Dune Luxury Camp in Merzouga, a setting for a luxury desert wedding"
            ratio="auto"
            className="h-full w-full"
            sizes="100vw"
            priority
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-brown/80" />
        <Container className="relative">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-sand">{w.eyebrow}</p>
            <h1 className="mt-6 font-display text-[2.8rem] leading-[1] text-paper sm:text-[4rem] lg:text-[4.8rem]">
              {w.h1}
            </h1>
            <p className="mt-7 max-w-2xl text-[0.9375rem] leading-relaxed text-paper/80">
              {w.heroText}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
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

      {/* 01 — YOUR WEDDING IN THE SAHARA */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <Eyebrow>{w.s1Eyebrow}</Eyebrow>
              <SectionTitle a={w.s1TitleA} b={w.s1TitleB} className="mt-6" />
              <Rule className="mt-8 max-w-xs" />
            </Reveal>
            <Reveal delay={110}>
              <p className="font-display text-[1.5rem] leading-snug text-brown sm:text-[1.75rem]">
                {w.s1P1}
              </p>
              <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted">{w.s1P2}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 02 — A UNIQUE DESERT WEDDING */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal>
              <Photo
                src="/images/hero-camp-sunset.jpeg"
                alt="The red Erg Chebbi dunes at sunset — a luxury desert wedding location in Merzouga, Morocco"
                ratio="4/3"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
            <Reveal delay={110}>
              <Eyebrow>{w.s2Eyebrow}</Eyebrow>
              <SectionTitle a={w.s2TitleA} b={w.s2TitleB} className="mt-6" />
              <p className="mt-7 text-[0.9375rem] leading-relaxed text-muted">{w.s2P1}</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{w.s2P2}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 03 — ROMANTIC SUNSET CEREMONY */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center">{w.s3Eyebrow}</Eyebrow>
            <SectionTitle a={w.s3TitleA} b={w.s3TitleB} className="mt-6" />
            <p className="mt-7 text-[0.9375rem] leading-relaxed text-muted">{w.s3P1}</p>
          </Reveal>
          <Reveal delay={120} className="mx-auto mt-14 max-w-4xl">
            <Photo
              src="/images/camp-tents-dusk.jpeg"
              alt="Private desert camp tents at dusk in Erg Chebbi, Merzouga — a romantic sunset ceremony setting"
              ratio="16/9"
              sizes="(max-width: 1024px) 100vw, 80vw"
            />
          </Reveal>
        </Container>
      </section>

      {/* 04 — MOROCCAN HOSPITALITY */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
            <Reveal className="lg:order-2">
              <Eyebrow>{w.s4Eyebrow}</Eyebrow>
              <SectionTitle a={w.s4TitleA} b={w.s4TitleB} className="mt-6" />
              <p className="mt-7 text-[0.9375rem] leading-relaxed text-muted">{w.s4P1}</p>
            </Reveal>
            <Reveal delay={110} className="lg:order-1">
              <Photo
                src="/images/moroccan-tea.jpeg"
                alt="Moroccan mint tea prepared for guests at Grand Dune Luxury Camp during a private desert celebration"
                ratio="1/1"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 05 — DESERT DINNER */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <Reveal>
              <Eyebrow>{w.s5Eyebrow}</Eyebrow>
              <SectionTitle a={w.s5TitleA} b={w.s5TitleB} className="mt-6" />
            </Reveal>
            <Reveal delay={110} className="flex items-center">
              <p className="border-l border-gold/40 pl-7 font-display text-[1.4rem] leading-relaxed text-brown sm:text-[1.6rem]">
                {w.s5P1}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 06 — MUSIC & CULTURE */}
      <section className="grain relative overflow-hidden bg-brown py-20 text-paper sm:py-28">
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal>
              <Eyebrow tone="light">{w.s6Eyebrow}</Eyebrow>
              <SectionTitle a={w.s6TitleA} b={w.s6TitleB} tone="light" className="mt-6" />
              <p className="mt-7 text-[0.9375rem] leading-relaxed text-paper/75">{w.s6P1}</p>
            </Reveal>
            <Reveal delay={110}>
              <Photo
                src="/images/camp-night-sky.jpeg"
                alt="Grand Dune desert camp glowing beneath the night sky after a wedding dinner in the Sahara"
                ratio="4/3"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 07 — PRIVATE CELEBRATIONS */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <Reveal>
              <Eyebrow>{w.s7Eyebrow}</Eyebrow>
              <SectionTitle a={w.s7TitleA} b={w.s7TitleB} className="mt-6" />
            </Reveal>
            <Reveal delay={100}>
              <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
                {w.s7List.map((item) => (
                  <li key={item} className="flex items-start gap-3 bg-cream p-6 text-sm text-brown-soft">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 08 — CUSTOM EXPERIENCES */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <Reveal>
              <Eyebrow>{w.s8Eyebrow}</Eyebrow>
              <SectionTitle a={w.s8TitleA} b={w.s8TitleB} className="mt-6" />
              <p className="mt-7 text-[0.9375rem] leading-relaxed text-muted">{w.s8P1}</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{w.s8P2}</p>
              <p className="mt-8 flex items-start gap-3 border border-line bg-cream p-5 text-sm text-brown-soft">
                <DuneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                {w.s8Note}
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 09 — CONTACT ABOUT YOUR WEDDING */}
      <section className="relative isolate overflow-hidden bg-brown py-24 sm:py-28">
        <div className="absolute inset-0">
          <Photo
            src="/images/camp-lights-evening.jpeg"
            alt="Camp lights glowing after sunset at Grand Dune Luxury Camp in Merzouga"
            ratio="auto"
            className="h-full w-full"
            sizes="100vw"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-brown/85" />
        <Container className="relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sand/40 text-sand">
              <QuoteIcon className="h-5 w-5" />
            </span>
            <Eyebrow tone="light" className="mt-7 justify-center">
              {w.s9Eyebrow}
            </Eyebrow>
            <SectionTitle a={w.s9TitleA} b={w.s9TitleB} tone="light" className="mt-6" />
            <p className="mt-7 text-[0.9375rem] leading-relaxed text-paper/75">{w.s9Text}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <CtaButton href={localisedPath(lang, "/contact")} variant="sand">
                {dict.ui.bookYourStay}
              </CtaButton>
              <CtaButton href={whatsappLink(defaultWhatsAppMessage())} variant="ghost-light" arrow={false}>
                {dict.ui.whatsappUs}
              </CtaButton>
              <CtaButton href={mailtoLink("Wedding enquiry — Grand Dune Luxury Camp")} variant="ghost-light">
                {EMAIL}
              </CtaButton>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
