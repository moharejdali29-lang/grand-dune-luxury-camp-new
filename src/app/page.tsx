import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { defaultLocale, locales } from "@/i18n";

export const dynamic = "force-dynamic";

const ORDER = ["en", "fr", "es", "de"];

export default async function RootPage() {
  const headerList = await headers();
  const acceptLanguage = headerList.get("accept-language") ?? "";

  const preferred = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase())
    .find((code) => (locales as readonly string[]).includes(code));

  const target = preferred ?? defaultLocale;
  const index = ORDER.indexOf(target);
  redirect(`/${index >= 0 ? ORDER[index] : defaultLocale}`);
}
