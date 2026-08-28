import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import {
  CtaButton,
  Container,
  Eyebrow,
  Photo,
  Rule,
  SectionTitle,
} from "@/components/ui";
import {
  AirIcon,
  BathIcon,
  BedIcon,
  CheckIcon,
  DuneIcon,
  UsersIcon,
  WifiIcon,
} from "@/components/Icons";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { buildMetadata, JsonLd } from "@/lib/seo";
import { SITE_NAME, SITE_URL, localisedPath, whatsappLink, defaultWhatsAppMessage } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

const PATHNAME = "/accommodation";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale: isLocale(locale) ? locale : "en",
    pathname: PATHNAME,
    title: dict.seo.accommodation.title,
    description: dict.seo.accommodation.description,
    image: "/images/tent-double.jpeg",
    imageAlt: "Comfortable double tent interior at Grand Dune Luxury Camp, Merzouga",
  });
}

export default async function AccommodationPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const lang: Locale = isLocale(locale) ? locale : "en";

  const facilityIcons = [
    { label: dict.facilities.privateTent, Icon: DuneIcon },
    { label: dict.facilities.privateBathroom, Icon: BathIcon },
    { label: dict.facilities.bedding, Icon: BedIcon },
    { label: dict.facilities.airConditioning, Icon: AirIcon },
    { label: dict.facilities.wifi, Icon: WifiIcon },
    { label: dict.facilities.duneView, Icon: DuneIcon },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: dict.tents.title,
          itemListElement: dict.tents.items.map((tent, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "HotelRoom",
              name: `${tent.name} — ${SITE_NAME}`,
              description: tent.summary,
              occupancy: { "@type": "QuantitativeValue", value: tent.capacity },
              image: `${SITE_URL}${tent.image}`,
              amenityFeature: [
                { "@type": "LocationFeatureSpecification", name: "Private bathroom", value: true },
                { "@type": "LocationFeatureSpecification", name: "Air conditioning", value: true },
                { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
              ],
            },
          })),
        }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-brown pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div className="absolute inset-0">
          <Photo
            src="/images/tent-double.jpeg"
            alt="Comfortable double tent interior at Grand Dune Luxury Camp in Merzouga"
            ratio="auto"
            className="h-full w-full"
            sizes="100vw"
            priority
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-brown/80" />
        <Container className="relative">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-sand">{dict.tents.pageEyebrow}</p>
            <h1 className="mt-6 font-display text-[2.8rem] leading-[1] text-paper sm:text-[4rem] lg:text-[4.8rem]">
              {dict.tents.pageTitleA}
              <br />
              <em className="not-italic text-sand">{dict.tents.pageTitleB}</em>
            </h1>
            <p className="mt-7 max-w-2xl text-[0.9375rem] leading-relaxed text-paper/80">
              {dict.tents.pageText}
            </p>
            <p className="mt-8 inline-block border border-paper/25 px-5 py-2.5 text-[0.6875rem] uppercase tracking-[0.18em] text-sand">
              {dict.tents.countNote}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* TENTS */}
      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <ul className="space-y-24 sm:space-y-32">
            {dict.tents.items.map((tent, i) => {
              const flip = i % 2 === 1;
              return (
                <li key={tent.id} id={tent.id} className="scroll-mt-28">
                  <div
                    className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                      flip ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    <Reveal>
                      <Photo
                        src={tent.image}
                        alt={tent.alt}
                        ratio="4/5"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </Reveal>

                    <Reveal delay={110}>
                      <p className="text-[0.625rem] uppercase tracking-[0.24em] text-gold-deep">
                        {tent.index} · {tent.subtitle}
                      </p>
                      <h2 className="mt-4 font-display text-[2.2rem] leading-tight text-brown sm:text-[2.8rem]">
                        {tent.name}
                      </h2>
                      <Rule className="my-6 max-w-[10rem]" />
                      <p className="text-[0.9375rem] leading-relaxed text-muted">
                        {tent.description}
                      </p>

                      <dl className="mt-8 grid grid-cols-2 gap-px border border-line bg-line">
                        <div className="bg-paper px-5 py-4">
                          <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                            {dict.tents.capacity}
                          </dt>
                          <dd className="mt-1.5 flex items-center gap-2 font-display text-xl text-brown">
                            <UsersIcon className="h-4 w-4 text-gold" />
                            {tent.capacity} {tent.capacity === 1 ? dict.ui.guest : dict.ui.guests}
                          </dd>
                        </div>
                        <div className="bg-paper px-5 py-4">
                          <dt className="text-[0.625rem] uppercase tracking-[0.18em] text-muted">
                            {dict.tents.beds}
                          </dt>
                          <dd className="mt-1.5 flex items-center gap-2 font-display text-xl text-brown">
                            <BedIcon className="h-4 w-4 text-gold" />
                            {tent.beds}
                          </dd>
                        </div>
                      </dl>

                      <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                        {[
                          dict.facilities.privateTent,
                          dict.facilities.privateBathroom,
                          dict.facilities.bedding,
                          dict.facilities.airConditioning,
                          dict.facilities.wifi,
                          dict.facilities.duneView,
                        ].map((facility) => (
                          <li key={facility} className="flex items-start gap-2.5 text-sm text-brown-soft">
                            <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                            {facility}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-9 flex flex-wrap items-end justify-between gap-5 border-t border-line pt-7">
                        <p className="text-sm text-muted">
                          {dict.ui.from}{" "}
                          <span className="font-display text-[2.1rem] leading-none text-brown">
                            €{tent.price}
                          </span>{" "}
                          <span className="text-xs uppercase tracking-[0.16em]">
                            {dict.ui.perNight}
                          </span>
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <CtaButton
                            href={`${localisedPath(lang, "/contact")}?tent=${tent.id}`}
                            variant="primary"
                          >
                            {dict.tents.enquireAbout}
                          </CtaButton>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* INCLUDED IN EVERY TENT */}
      <section className="bg-cream py-20 sm:py-24">
        <Container>
          <Reveal>
            <Eyebrow>{dict.tents.facilitiesTitle}</Eyebrow>
          </Reveal>
          <ul className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {facilityIcons.map(({ label, Icon }, i) => (
              <Reveal as="li" key={label + i} delay={i * 60} className="flex items-center gap-4 bg-cream p-7">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-gold/30 text-gold-deep">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="text-sm text-brown">{label}</span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* RATES NOTE */}
      <section className="bg-paper py-16 sm:py-20">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <Eyebrow className="justify-center">{dict.tents.noteTitle}</Eyebrow>
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted">{dict.tents.noteText}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <CtaButton href={localisedPath(lang, "/contact")} variant="primary">
                {dict.ui.bookYourStay}
              </CtaButton>
              <CtaButton
                href={whatsappLink(defaultWhatsAppMessage())}
                variant="ghost-dark"
                arrow={false}
              >
                {dict.ui.whatsappUs}
              </CtaButton>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
