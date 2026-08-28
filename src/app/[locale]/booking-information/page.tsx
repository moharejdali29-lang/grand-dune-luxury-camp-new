import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { CtaButton, Container, Eyebrow, Rule } from "@/components/ui";
import { getDictionary, isLocale, type Locale } from "@/i18n";
import { buildMetadata } from "@/lib/seo";
import { localisedPath, whatsappLink, defaultWhatsAppMessage } from "@/lib/site";

type Props = { params: Promise<{ locale: string }> };

const PATHNAME = "/booking-information";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale: isLocale(locale) ? locale : "en",
    pathname: PATHNAME,
    title: dict.seo.terms.title,
    description: dict.seo.terms.description,
  });
}

export default async function BookingInformationPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const lang: Locale = isLocale(locale) ? locale : "en";

  return (
    <section className="bg-paper pb-24 pt-36 sm:pb-28 sm:pt-44">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Eyebrow>{dict.business.name}</Eyebrow>
            <h1 className="mt-6 font-display text-[2.4rem] leading-tight text-brown sm:text-[3.2rem]">
              {dict.terms.h1}
            </h1>
            <Rule className="mt-8" />
          </Reveal>

          <div className="mt-12 space-y-10">
            {dict.terms.body.map((section, i) => (
              <Reveal key={section.h} delay={i * 60}>
                <h2 className="font-display text-[1.6rem] leading-snug text-brown">{section.h}</h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{section.p}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 border-t border-line pt-10">
            <div className="flex flex-wrap gap-3">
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
        </div>
      </Container>
    </section>
  );
}
