import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import { Container, Eyebrow, Rule } from "@/components/ui";
import { getDictionary, isLocale } from "@/i18n";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

const PATHNAME = "/privacy-policy";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return buildMetadata({
    locale: isLocale(locale) ? locale : "en",
    pathname: PATHNAME,
    title: dict.seo.privacy.title,
    description: dict.seo.privacy.description,
  });
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <section className="bg-paper pb-24 pt-36 sm:pb-28 sm:pt-44">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <Eyebrow>{dict.business.name}</Eyebrow>
            <h1 className="mt-6 font-display text-[2.4rem] leading-tight text-brown sm:text-[3.2rem]">
              {dict.privacy.h1}
            </h1>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-muted">
              {dict.privacy.updated}: 2026
            </p>
            <Rule className="mt-8" />
          </Reveal>

          <div className="mt-12 space-y-10">
            {dict.privacy.body.map((section, i) => (
              <Reveal key={section.h} delay={i * 60}>
                <h2 className="font-display text-[1.6rem] leading-snug text-brown">{section.h}</h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{section.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
