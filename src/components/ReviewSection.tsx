"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { Dictionary, Locale } from "@/i18n";
import { CheckIcon, QuoteIcon, StarIcon } from "./Icons";

export type ReviewItem = {
  id: number;
  name: string;
  rating: number;
  body: string;
  createdAt: string;
};

function Stars({ value, size = "h-4 w-4" }: { value: number; size?: string }) {
  return (
    <span className="flex items-center gap-0.5 text-gold" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <StarIcon key={n} className={size} filled={n <= value} />
      ))}
    </span>
  );
}

function formatDate(value: string, locale: Locale) {
  try {
    return new Intl.DateTimeFormat(locale, {
      year: "numeric",
      month: "long",
    }).format(new Date(value));
  } catch {
    return "";
  }
}

export function ReviewSection({
  dict,
  locale,
  reviews,
}: {
  dict: Dictionary;
  locale: Locale;
  reviews: ReviewItem[];
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [touched, setTouched] = useState(false);
  const [rating, setRating] = useState(0);
  const [list, setList] = useState<ReviewItem[]>(reviews);
  const [form, setForm] = useState({ name: "", email: "", body: "" });

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/reviews", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { reviews?: ReviewItem[] };
      if (Array.isArray(data.reviews)) setList(data.reviews);
    } catch {
      /* keep the server-rendered list */
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const valid =
    form.name.trim().length > 1 && emailValid && rating >= 1 && form.body.trim().length > 9;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, rating, locale }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      setForm({ name: "", email: "", body: "" });
      setRating(0);
      setTouched(false);
      await refresh();
    } catch {
      setStatus("error");
    }
  }

  const showError = touched && !valid;

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div>
        <form onSubmit={onSubmit} noValidate className="border border-line bg-paper p-6 sm:p-8">
          <h3 className="font-display text-[1.7rem] leading-tight text-brown">
            {dict.reviews.formTitle}
          </h3>

          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="rv-name" className="field-label">
                {dict.reviews.labels.name} <span aria-hidden="true" className="text-gold">*</span>
              </label>
              <input
                id="rv-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                className="field"
                placeholder={dict.reviews.labels.namePh}
                value={form.name}
                onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
              />
            </div>

            <div>
              <label htmlFor="rv-email" className="field-label">
                {dict.reviews.labels.email} <span aria-hidden="true" className="text-gold">*</span>
              </label>
              <input
                id="rv-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="field"
                placeholder={dict.reviews.labels.emailPh}
                value={form.email}
                onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              />
              <p className="mt-2 text-xs text-muted">{EMAIL}</p>
            </div>

            <fieldset>
              <legend className="field-label">
                {dict.reviews.labels.rating} <span aria-hidden="true" className="text-gold">*</span>
              </legend>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1" role="radiogroup" aria-label={dict.reviews.labels.rating}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      role="radio"
                      aria-checked={rating === n}
                      aria-label={`${n} ${dict.reviews.ratingOf}`}
                      onClick={() => setRating(n)}
                      className={`p-1 transition-transform duration-200 hover:scale-110 ${
                        n <= rating ? "text-gold" : "text-line hover:text-sand"
                      }`}
                    >
                      <StarIcon className="h-6 w-6" filled={n <= rating} />
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <span className="text-xs uppercase tracking-[0.16em] text-muted">
                    {rating} {dict.reviews.ratingOf}
                  </span>
                )}
              </div>
            </fieldset>

            <div>
              <label htmlFor="rv-body" className="field-label">
                {dict.reviews.labels.review} <span aria-hidden="true" className="text-gold">*</span>
              </label>
              <textarea
                id="rv-body"
                name="review"
                rows={5}
                required
                className="field resize-y"
                placeholder={dict.reviews.labels.reviewPh}
                value={form.body}
                onChange={(e) => setForm((p) => ({ ...p, body: e.target.value }))}
              />
            </div>
          </div>

          {showError && (
            <p role="alert" className="mt-5 text-sm text-[#8f4a2e]">
              {dict.reviews.validation}
            </p>
          )}
          {status === "error" && !showError && (
            <p role="alert" className="mt-5 text-sm text-[#8f4a2e]">
              {dict.reviews.errorTitle} {dict.reviews.errorText}
            </p>
          )}
          {status === "success" && (
            <p role="status" className="mt-5 flex items-start gap-2 text-sm text-gold-deep">
              <CheckIcon className="mt-0.5 h-4 w-4" />
              <span>
                {dict.reviews.successTitle} {dict.reviews.successText}
              </span>
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-7 w-full bg-brown px-7 py-3.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-paper transition-all duration-300 hover:bg-gold-deep disabled:opacity-60"
          >
            {status === "sending" ? dict.ui.sending : dict.reviews.submit}
          </button>
        </form>
      </div>

      <div>
        {list.length === 0 ? (
          <div className="flex h-full flex-col justify-center border border-dashed border-line bg-cream/60 p-10 text-center">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/10 text-gold">
              <QuoteIcon className="h-5 w-5" />
            </span>
            <h3 className="mt-6 font-display text-[1.7rem] text-brown">{dict.reviews.emptyTitle}</h3>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {dict.reviews.emptyText}
            </p>
          </div>
        ) : (
          <ul className="space-y-6">
            {list.map((review) => (
              <li key={review.id} className="border border-line bg-paper p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-xl text-brown">{review.name}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">
                      {formatDate(review.createdAt, locale)}
                    </p>
                  </div>
                  <Stars value={review.rating} />
                </div>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-brown-soft">{review.body}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const EMAIL = "moharejdali29@gmail.com";
