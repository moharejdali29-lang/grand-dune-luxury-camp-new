import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./Icons";
import { MAPS_EMBED_SRC, MAPS_LINK } from "@/lib/site";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "dark",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <p
      className={`eyebrow flex items-center gap-3 ${
        tone === "light" ? "text-sand" : "text-gold-deep"
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-px w-8 ${tone === "light" ? "bg-sand/60" : "bg-gold/50"}`}
      />
      {children}
    </p>
  );
}

export function SectionTitle({
  a,
  b,
  id,
  className = "",
  tone = "dark",
}: {
  a: string;
  b: string;
  id?: string;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <h2
      id={id}
      className={`font-display text-[2.1rem] leading-[1.06] sm:text-[2.9rem] lg:text-[3.4rem] ${
        tone === "light" ? "text-paper" : "text-brown"
      } ${className}`}
    >
      {a}
      <br />
      <em className="not-italic text-gold">{b}</em>
    </h2>
  );
}

export function Rule({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" className={`rule ${className}`} />;
}

export function Photo({
  src,
  alt,
  ratio = "4/5",
  className = "",
  imgClassName = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  kenburns = false,
}: {
  src: string;
  alt: string;
  ratio?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  kenburns?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-cream ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        sizes={sizes}
        className={`h-full w-full object-cover ${kenburns ? "kenburns" : ""} ${imgClassName}`}
      />
    </div>
  );
}

type CtaVariant = "primary" | "sand" | "ghost-dark" | "ghost-light";

const variantClasses: Record<CtaVariant, string> = {
  primary: "bg-brown text-paper hover:bg-gold-deep",
  sand: "bg-sand text-brown hover:bg-gold hover:text-paper",
  "ghost-dark": "border border-brown/25 text-brown hover:border-gold hover:text-gold-deep",
  "ghost-light": "border border-paper/40 text-paper hover:bg-paper hover:text-brown",
};

const ctaBase =
  "group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60";

export function CtaButton({
  href,
  children,
  variant = "primary",
  className = "",
  arrow = true,
  external = false,
  type,
  disabled,
  onClick,
  full = false,
}: {
  href?: string;
  children: ReactNode;
  variant?: CtaVariant;
  className?: string;
  arrow?: boolean;
  external?: boolean;
  type?: "submit" | "button";
  disabled?: boolean;
  onClick?: () => void;
  full?: boolean;
}) {
  const classes = `${ctaBase} ${variantClasses[variant]} ${full ? "w-full" : ""} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      )}
    </>
  );

  if (href && !type) {
    if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} className={classes} disabled={disabled} onClick={onClick}>
      {inner}
    </button>
  );
}

export function TextLink({
  href,
  children,
  tone = "dark",
}: {
  href: string;
  children: ReactNode;
  tone?: "dark" | "light";
}) {
  const external = href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
  const classes = `group inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] transition-colors ${
    tone === "light" ? "text-sand hover:text-paper" : "text-gold-deep hover:text-brown"
  }`;
  const inner = (
    <>
      {children}
      <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </>
  );
  if (external) {
    return (
      <a
        href={href}
        className={classes}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.q} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 transition-colors hover:text-gold-deep [&::-webkit-details-marker]:hidden">
            <h3 className="font-display text-xl leading-snug sm:text-[1.4rem]">{item.q}</h3>
            <span
              aria-hidden="true"
              className="mt-1.5 shrink-0 text-gold transition-transform duration-300 group-open:rotate-45"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="max-w-3xl pb-7 pr-10 text-[0.9375rem] leading-relaxed text-muted">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function MapEmbed({ title }: { title: string }) {
  return (
    <div className="border border-line bg-cream">
      <iframe
        title={title}
        src={MAPS_EMBED_SRC}
        width="100%"
        height={600}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="block w-full border-0"
        style={{ height: 600, maxHeight: "70vh", minHeight: 380 }}
      />
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">{title}</p>
        <a
          href={MAPS_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-gold-deep transition-colors hover:text-brown"
        >
          Google Maps
          <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}
