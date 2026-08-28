import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/Header";
import { getDictionary, isLocale, locales } from "@/i18n";
import { SITE_NAME, SITE_URL, defaultWhatsAppMessage } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <>
      <Header dict={dict} locale={locale} />
      <main id="main" className="min-h-screen">
        {children}
      </main>
      <Footer dict={dict} locale={locale} />
      <FloatingWhatsApp label={dict.ui.whatsappUs} message={defaultWhatsAppMessage()} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: SITE_NAME,
            url: SITE_URL,
            inLanguage: locale,
          }),
        }}
      />
    </>
  );
}
