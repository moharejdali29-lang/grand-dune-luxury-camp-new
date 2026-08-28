import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-paper px-6 py-28">
      <div className="max-w-xl text-center">
        <p className="eyebrow text-gold-deep">{SITE_NAME}</p>
        <h1 className="mt-6 font-display text-[2.6rem] leading-tight text-brown sm:text-[3.4rem]">
          Page not found
        </h1>
        <p className="mt-5 text-sm leading-relaxed text-muted">
          The page you are looking for has moved or no longer exists.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href="/en"
            className="bg-brown px-7 py-3.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-paper transition-colors hover:bg-gold-deep"
          >
            Back to the homepage
          </Link>
          <Link
            href="/en/contact"
            className="border border-brown/25 px-7 py-3.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-brown transition-colors hover:border-gold hover:text-gold-deep"
          >
            Contact &amp; booking
          </Link>
        </div>
      </div>
    </div>
  );
}
