import type { MetadataRoute } from "next";
import { locales } from "@/i18n";
import { SITE_URL } from "@/lib/site";

const ROUTES = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/accommodation", priority: 0.95, changeFrequency: "monthly" as const },
  { path: "/experiences", priority: 0.9, changeFrequency: "monthly" as const },
  {
    path: "/errachidia-to-merzouga-transfer",
    priority: 0.9,
    changeFrequency: "monthly" as const,
  },
  { path: "/weddings-events", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/booking-information", priority: 0.4, changeFrequency: "yearly" as const },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${route.path}`,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: locale === "en" ? route.priority : route.priority - 0.1,
      alternates: {
        languages: Object.fromEntries(
          locales.map((code) => [code, `${SITE_URL}/${code}${route.path}`]),
        ),
      },
    })),
  );
}
