import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { ReviewSection, type ReviewItem } from "@/components/ReviewSection";
import {
  CtaButton,
  Container,
  Eyebrow,
  FaqList,
  MapEmbed,
  Photo,
  Rule,
  SectionTitle,
  TextLink,
} from "@/components/ui";
import {
  AirIcon,
  BathIcon,
  BedIcon,
  DuneIcon,
  UsersIcon,
  WifiIcon,
} from "@/components/Icons";
import { db } from "@/db";
import { reviews as reviewsTable } from "@/db/schema";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { buildMetadata, JsonLd } from "@/lib/seo";
import {
  EMAIL,
  SITE_NAME,
  SITE_URL,
  localisedPath,
  mailtoLink,
  whatsappLink,
  defaultWhatsAppMessage,
} from "@/lib/site";

export const revalidate = 300;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale: isLocale(locale) ? locale : "en",
    pathname: "/",
    title: dict.seo.home.title,
    description: dict.seo.home.description,
  });
}

async function loadReviews(locale: string): Promise<ReviewItem[]> {
  try {
    const rows = await db
      .select({
        id: reviewsTable.id,
        name: reviewsTable.name,
        rating: reviewsTable.rating,
        body: reviewsTable.body,
        createdAt: reviewsTable.createdAt,
      })
      .from(reviewsTable)
      .where(eq(reviewsTable.status, "published"))
      .orderBy(desc(reviewsTable.createdAt))
      .limit(6);
    return rows.map((r) => ({
      id: r.id,
      name: r.name,
      rating: r.rating,
      body: r.body,
      createdAt: r.createdAt.toISOString(),
    }));
  } catch {
    return [];
  }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const lang: Locale = isLocale(locale) ? locale : "en";
  const reviewList = await loadReviews(locale);

  const featured = [dict.tents.items[0], dict.tents.items[3], dict.tents.items[5]];
  const gallery = [
    { src: "/images/hero-camp-sunset.jpeg", alt: "Grand Dune Luxury Camp exterior in the Erg Chebbi desert at sunset" },
    { src: "/images/camp-tents-dusk.jpeg", alt: "Luxury desert camp tents at dusk in Merzouga" },
    { src: "/images/moroccan-tea.jpeg", alt: "Moroccan tea served at Grand Dune camp" },
    { src: "/images/camp-lights-evening.jpeg", alt: "Camp lights glowing after sunset in Merzouga" },
  ];

  const facilityIcons = [
    { key: "privateBathroom", Icon: BathIcon },
    { key: "bedding", Icon: BedIcon },
    { key: "wifi", Icon: WifiIcon },
    { key: "airConditioning", Icon: AirIcon },
    { key: "privateTent", Icon: DuneIcon },
    { key: "duneView", Icon: DuneIcon },
  ] as const;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: SITE_NAME,
          description:
            "Private desert tents and authentic Sahara hospitality in Merzouga, Erg Chebbi, Morocco.",
          url: `${SITE_URL}/${lang}`,
          telephone: dict.business.phoneRaw,
          email: EMAIL,
          image: `${SITE_URL}/images/hero-camp-sunset.jpeg`,
          priceRange: dict.business.priceRange,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Merzouga",
            addressRegion: dict.business.region,
            addressCountry: "MA",
          },
          geo: { "@type": "GeoCoordinates", latitude: 31.0989, longitude: -3.9794 },
          amenitiesFeature: [
            { "@type": "LocationFeatureSpecification", name: "Private bathroom", value: true },
            { "@type": "LocationFeatureSpecification", name: "Air conditioning", value: true },
            { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
            { "@type": "LocationFeatureSpecification", name: "Breakfast", value: true },
          ],
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: dict.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />

      {/* 01 — HERO */}
      <section aria-labelledby="hero-title" className="relative isolate min-h-[100svh] overflow-hidden bg-brown">
        <div className="absolute inset-0">
          <Photo
            src="/images/hero-camp-sunset.jpeg"
            alt="Grand Dune Luxury Camp beside the red Erg Chebbi dunes at sunset in Merzouga, Morocco"
            ratio="auto"
            className="h-full w-full"
            imgClassName="kenburns"
            priority
            sizes="100vw"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-brown/70 via-brown/35 to-brown/85"
        />

        <Container className="relative flex min-h-[100svh] flex-col justify-center pb-28 pt-32">
          <div className="max-w-3xl">
            <p className="fade-up eyebrow text-sand" style={{ animationDelay: "120ms" }}>
              {dict.home.heroEyebrow}
            </p>
            <h1
              id="hero-title"
              className="fade-up mt-6 font-display text-[3rem] leading-[0.98] text-paper sm:text-[4.4rem] lg:text-[5.6rem]"
              style={{ animationDelay: "240ms" }}
            >
              {dict.home.heroTitleA}
              <br />
              <em className="not-italic text-sand">{dict.home.heroTitleB}</em>
            </h1>
            <p
              className="fade-up mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-paper/85"
              style={{ animationDelay: "360ms" }}
            >
              {dict.home.heroText}
            </p>
            <div
              className="fade-up mt-10 flex flex-wrap gap-3"
              style={{ animationDelay: "480ms" }}
            >
              <CtaButton href={localisedPath(lang, "/contact")} variant="sand">
                {dict.ui.bookYourStay}
              </CtaButton>
              <CtaButton
                href={whatsappLink(defaultWhatsAppMessage())}
                variant="ghost-light"
                arrow={false}
              >
                {dict.ui.whatsappUs}
              </CtaButton>
            </div>
          </div>

          <dl className="fade-up mt-16 grid max-w-3xl grid-cols-2 gap-px border border-paper/15 bg-paper/15 sm:grid-cols-3" style={{ animationDelay: "600ms" }}>
            {[
              { t: dict.home.factTents, d: dict.home.factTentsNote },
              { t: `${dict.home.factFrom} €35`, d: dict.home.factFromNote },
              { t: dict.home.factWhere, d: dict.home.factWhereNote },
            ].map((fact) => (
              <div key={fact.t} className="bg-brown/70 px-5 py-5 backdrop-blur-sm">
                <dt className="font-display text-xl text-paper">{fact.t}</dt>
                <dd className="mt-1 text-[0.6875rem] uppercase tracking-[0.16em] text-sand">
                  {fact.d}
                </dd>
              </div>
            ))}
          </dl>
        </Container>

        <div className="absolute inset-x-0 bottom-6 flex justify-center">
          <a
            href="#welcome"
            className="scroll-cue flex flex-col items-center gap-2 text-[0.625rem] uppercase tracking-[0.24em] text-paper/70 transition-colors hover:text-paper"
          >
            {dict.ui.scrollToExplore}
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
        </div>
      </section>

      {/* 02 — INTRODUCTION */}
      <section id="welcome" className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
            <Reveal>
              <Eyebrow>{dict.home.introEyebrow}</Eyebrow>
              <SectionTitle a={dict.home.introTitleA} b={dict.home.introTitleB} className="mt-6" />
              <Rule className="mt-8 max-w-xs" />
            </Reveal>
            <Reveal delay={120}>
              <p className="font-display text-[1.5rem] leading-snug text-brown sm:text-[1.75rem]">
                {dict.home.introP1}
              </p>
              <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted">{dict.home.introP2}</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{dict.home.introP3}</p>
              <div className="mt-9">
                <TextLink href={localisedPath(lang, "/accommodation")}>
                  {dict.ui.viewAccommodation}
                </TextLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 03 — WHY STAY WITH US */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <Reveal>
            <Eyebrow>{dict.home.whyEyebrow}</Eyebrow>
            <SectionTitle a={dict.home.whyTitleA} b={dict.home.whyTitleB} className="mt-6 max-w-2xl" />
          </Reveal>
          <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {dict.home.why.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 70} className="bg-cream p-8">
                <span className="text-[0.625rem] tracking-[0.24em] text-gold">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-[1.55rem] leading-snug text-brown">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* 04 — ACCOMMODATION */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <Eyebrow>{dict.home.stayEyebrow}</Eyebrow>
              <SectionTitle a={dict.home.stayTitleA} b={dict.home.stayTitleB} className="mt-6" />
            </Reveal>
            <Reveal delay={100} className="max-w-md">
              <p className="text-sm leading-relaxed text-muted">{dict.home.stayText}</p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {featured.map((tent, i) => (
              <Reveal as="article" key={tent.id} delay={i * 110}>
                <Link href={`${localisedPath(lang, "/accommodation")}#${tent.id}`} className="group block">
                  <Photo
                    src={tent.image}
                    alt={tent.alt}
                    ratio="4/5"
                    className="transition-transform duration-700 group-hover:-translate-y-1"
                    imgClassName="transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <p className="mt-5 text-[0.625rem] uppercase tracking-[0.2em] text-gold-deep">
                    {tent.index} · {tent.subtitle}
                  </p>
                  <h3 className="mt-2 font-display text-[1.7rem] leading-tight text-brown transition-colors group-hover:text-gold-deep">
                    {tent.name}
                  </h3>
                  <p className="mt-2 text-sm text-muted">{tent.summary}</p>
                  <p className="mt-4 text-sm text-brown">
                    {dict.ui.from} <strong className="font-semibold">€{tent.price}</strong>{" "}
                    <span className="text-muted">{dict.ui.perNight}</span>
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm text-muted">{dict.home.stayNote}</p>
            <CtaButton href={localisedPath(lang, "/accommodation")} variant="ghost-dark">
              {dict.ui.viewAccommodation}
            </CtaButton>
          </div>
        </Container>
      </section>

      {/* 05 — SAHARA EXPERIENCES */}
      <section className="grain relative overflow-hidden bg-brown py-20 text-paper sm:py-28">
        <Container className="relative">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal>
              <Photo
                src="/images/camp-night-sky.jpeg"
                alt="Grand Dune desert camp glowing beneath the night sky over Erg Chebbi"
                ratio="4/3"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
            <Reveal delay={120}>
              <Eyebrow tone="light">{dict.home.expEyebrow}</Eyebrow>
              <SectionTitle
                a={dict.home.expTitleA}
                b={dict.home.expTitleB}
                tone="light"
                className="mt-6"
              />
              <p className="mt-7 max-w-lg text-[0.9375rem] leading-relaxed text-paper/75">
                {dict.home.expText}
              </p>
              <ul className="mt-9 flex flex-wrap gap-2.5">
                {dict.home.expTags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-paper/20 px-4 py-2 text-[0.6875rem] uppercase tracking-[0.14em] text-paper/80"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <CtaButton href={localisedPath(lang, "/experiences")} variant="sand">
                  {dict.ui.viewExperiences}
                </CtaButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 06 — OUR WAY OF HOSTING */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
            <Reveal className="lg:order-2">
              <Eyebrow>{dict.home.storyEyebrow}</Eyebrow>
              <SectionTitle a={dict.home.storyTitleA} b={dict.home.storyTitleB} className="mt-6" />
              <p className="mt-7 text-[0.9375rem] leading-relaxed text-muted">{dict.home.storyP1}</p>
              <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{dict.home.storyP2}</p>
              <div className="mt-9">
                <TextLink href={localisedPath(lang, "/contact")}>{dict.nav.contact}</TextLink>
              </div>
            </Reveal>
            <Reveal delay={120} className="lg:order-1">
              <Photo
                src="/images/moroccan-tea.jpeg"
                alt="Moroccan tea prepared for guests at Grand Dune Luxury Camp in Merzouga"
                ratio="1/1"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 07 — GALLERY */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <Reveal>
            <Eyebrow>{dict.home.galleryEyebrow}</Eyebrow>
            <SectionTitle a={dict.home.galleryTitleA} b={dict.home.galleryTitleB} className="mt-6" />
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted">
              {dict.home.galleryText}
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((shot, i) => (
              <Reveal key={shot.src} delay={i * 90}>
                <Photo
                  src={shot.src}
                  alt={shot.alt}
                  ratio={i % 2 === 0 ? "4/5" : "4/5"}
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">{dict.ui.allPhotos}</p>
        </Container>
      </section>

      {/* 08 — GUEST REVIEWS */}
      <section id="reviews" className="bg-paper py-20 sm:py-28">
        <Container>
          <Reveal>
            <Eyebrow>{dict.reviews.eyebrow}</Eyebrow>
            <SectionTitle a={dict.reviews.titleA} b={dict.reviews.titleB} className="mt-6" />
            <p className="mt-6 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
              {dict.reviews.text}
            </p>
          </Reveal>
          <div className="mt-14">
            <ReviewSection dict={dict} locale={lang} reviews={reviewList} />
          </div>
        </Container>
      </section>

      {/* 09 — LOCATION */}
      <section id="location" className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-16">
            <Reveal>
              <Eyebrow>{dict.home.locationEyebrow}</Eyebrow>
              <SectionTitle a={dict.home.locationTitleA} b={dict.home.locationTitleB} className="mt-6" />
              <p className="mt-7 text-[0.9375rem] leading-relaxed text-muted">
                {dict.home.locationText}
              </p>
              <ul className="mt-8 space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <DuneIcon className="mt-0.5 h-4 w-4 text-gold" />
                  {dict.business.addressLine}
                </li>
                <li className="flex items-start gap-3">
                  <UsersIcon className="mt-0.5 h-4 w-4 text-gold" />
                  {dict.tents.countNote}
                </li>
              </ul>
              <ul className="mt-8 grid gap-2 sm:grid-cols-2">
                {facilityIcons.map(({ key, Icon }) => (
                  <li key={key} className="flex items-center gap-2.5 text-sm text-muted">
                    <Icon className="h-4 w-4 text-gold" />
                    {dict.facilities[key]}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <CtaButton href={localisedPath(lang, "/errachidia-to-merzouga-transfer")} variant="ghost-dark">
                  {dict.nav.transfer}
                </CtaButton>
              </div>
            </Reveal>
            <Reveal delay={120}>
              <MapEmbed title={dict.business.addressLine} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 10 — FAQ */}
      <section id="faq" className="bg-paper py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
            <Reveal>
              <Eyebrow>{dict.home.faqEyebrow}</Eyebrow>
              <SectionTitle a={dict.home.faqTitleA} b={dict.home.faqTitleB} className="mt-6" />
              <p className="mt-6 text-sm leading-relaxed text-muted">{dict.home.faqText}</p>
              <div className="mt-8 space-y-2 text-sm">
                <a href={whatsappLink(defaultWhatsAppMessage())} target="_blank" rel="noopener noreferrer" className="block text-gold-deep transition-colors hover:text-brown">
                  {dict.business.phoneDisplay}
                </a>
                <a href={mailtoLink("Grand Dune Luxury Camp — enquiry")} className="block break-all text-gold-deep transition-colors hover:text-brown">
                  {EMAIL}
                </a>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <FaqList items={dict.faq} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 11 — FINAL CTA */}
      <section className="relative isolate overflow-hidden bg-brown py-24 sm:py-32">
        <div className="absolute inset-0">
          <Photo
            src="/images/camp-tents-dusk.jpeg"
            alt="Luxury desert camp tents at dusk at Grand Dune Luxury Camp, Merzouga"
            ratio="auto"
            className="h-full w-full"
            sizes="100vw"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-brown/82" />
        <Container className="relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-sand">{dict.home.ctaEyebrow}</p>
            <SectionTitle
              a={dict.home.ctaTitleA}
              b={dict.home.ctaTitleB}
              tone="light"
              className="mt-6"
            />
            <p className="mt-7 text-[0.9375rem] leading-relaxed text-paper/75">{dict.home.ctaText}</p>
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
