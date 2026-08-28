import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { getDictionary } from "@/i18n";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Luxury Desert Camp in Merzouga, Erg Chebbi`,
    template: `%s`,
  },
  applicationName: SITE_NAME,
  keywords: [
    "Grand Dune Luxury Camp",
    "luxury desert camp Merzouga",
    "luxury camp Merzouga",
    "Merzouga desert camp",
    "Erg Chebbi luxury camp",
    "luxury Sahara camp Morocco",
    "Merzouga luxury tents",
    "Sahara desert accommodation",
    "Merzouga desert experience",
    "Errachidia to Merzouga transfer",
  ],
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#f4eee4",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale?: string }>;
}) {
  const { locale } = await params;
  const dict = getDictionary(locale);

  return (
    <html lang={dict.locale} dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-paper text-brown antialiased">{children}</body>
    </html>
  );
}
