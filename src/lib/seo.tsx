import type { Metadata } from "next";
import { locales, type Locale } from "@/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export function buildMetadata({
  locale,
  pathname,
  title,
  description,
  image = "/images/hero-camp-sunset.jpeg",
  imageAlt = "Grand Dune Luxury Camp beside the Erg Chebbi dunes at sunset",
}: {
  locale: Locale;
  pathname: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
}): Metadata {
  const clean = pathname === "/" ? "" : pathname;
  const canonical = `${SITE_URL}/${locale}${clean}`;

  const languages: Record<string, string> = {};
  for (const code of locales) {
    languages[code] = `${SITE_URL}/${code}${clean}`;
  }
  languages["x-default"] = `${SITE_URL}/en${clean}`;

  const imageUrl = new URL(image, SITE_URL).toString();

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: SITE_NAME,
      locale: locale.replace("-", "_"),
      title,
      description,
      images: [{ url: imageUrl, width: 1041, height: 639, alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: { index: true, follow: true },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
