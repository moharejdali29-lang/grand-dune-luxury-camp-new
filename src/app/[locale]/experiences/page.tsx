import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { CtaButton, Container, Eyebrow, Photo, SectionTitle } from "@/components/ui";
import { CompassIcon, DuneIcon } from "@/components/Icons";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { buildMetadata, JsonLd } from "@/lib/seo";
import { SITE_URL, localisedPath, whatsappLink, defaultWhatsAppMessage } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

const PATHNAME = "/experiences";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale: isLocale(locale) ? locale : "en",
    pathname: PATHNAME,
    title: dict.seo.experiences.title,
    description: dict.seo.experiences.description,
    image: "/images/hero-camp-sunset.jpeg",
    imageAlt: "The red Erg Chebbi dunes at sunset near Grand Dune Luxury Camp, Merzouga",
  });
}

export default async function ExperiencesPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const lang: Locale = isLocale(locale) ? locale : "en";

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: dict.experiences.title,
          itemListElement: [...dict.experiences.cards, ...dict.experiences.list].map(
            (item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.title,
              description: item.text,
            }),
          ),
        }}
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-brown pb-16 pt-36 sm:pb-24 sm:pt-44">
        <div className="absolute inset-0">
          <Photo
            src="/images/hero-camp-sunset.jpeg"
            alt="The red Erg Chebbi dunes at sunset near Grand Dune Luxury Camp in Merzouga"
            ratio="auto"
            className="h-full w-full"
            sizes="100vw"
            priority
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-brown/78" />
        <Container className="relative">
          <Reveal className="max-w-3xl">
            <p className="eyebrow text-sand">{dict.experiences.pageEyebrow}</p>
            <h1 className="mt-6 font-display text-[2.8rem] leading-[1] text-paper sm:text-[4rem] lg:text-[4.8rem]">
              {dict.experiences.pageTitleA}
              <br />
              <em className="not-italic text-sand">{dict.experiences.pageTitleB}</em>
            </h1>
            <p className="mt-7 max-w-2xl text-[0.9375rem] leading-relaxed text-paper/80">
              {dict.experiences.pageText}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* SIGNATURE EXPERIENCES */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <Reveal>
            <Eyebrow>{dict.experiences.signatureTitle}</Eyebrow>
            <p className="mt-6 max-w-2xl font-display text-[1.7rem] leading-snug text-brown sm:text-[2rem]">
              {dict.experiences.signatureText}
            </p>
          </Reveal>

          <ul className="mt-14 grid gap-10 sm:grid-cols-2">
            {dict.experiences.cards.map((card, i) => (
              <Reveal as="li" key={card.title} delay={i * 90}>
                <article className="group">
                  <Photo
                    src={card.image}
                    alt={card.alt}
                    ratio="4/3"
                    sizes="(max-width: 640px) 100vw, 50vw"
                    imgClassName="transition-transform duration-[1400ms] group-hover:scale-[1.05]"
                  />
                  <h2 className="mt-6 font-display text-[1.8rem] leading-snug text-brown">
                    {card.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{card.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* MORE TO EXPLORE */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
            <Reveal>
              <Eyebrow>Merzouga · Sahara</Eyebrow>
              <h2 className="mt-6 font-display text-[2.1rem] leading-tight text-brown sm:text-[2.6rem]">
                {dict.experiences.moreTitle}
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-muted">{dict.experiences.moreText}</p>
              <div className="mt-8 flex items-start gap-3 border border-line bg-paper p-5">
                <DuneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <p className="text-sm leading-relaxed text-brown-soft">
                  {dict.experiences.requestNote}
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <ol className="grid gap-px border border-line bg-line sm:grid-cols-2">
                {dict.experiences.list.map((item, i) => (
                  <li key={item.title} className="bg-cream p-7 transition-colors hover:bg-paper">
                    <span className="text-[0.625rem] tracking-[0.24em] text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-display text-[1.4rem] leading-snug text-brown">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-muted">{item.text}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* CTA */}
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
        <div aria-hidden="true" className="absolute inset-0 bg-brown/84" />
        <Container className="relative">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sand/40 text-sand">
              <CompassIcon className="h-5 w-5" />
            </span>
            <SectionTitle
              a={dict.home.ctaTitleA}
              b={dict.home.ctaTitleB}
              tone="light"
              className="mt-7"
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
