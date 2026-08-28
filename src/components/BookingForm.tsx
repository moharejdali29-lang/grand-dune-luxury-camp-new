"use client";

import { useState, type FormEvent } from "react";
import type { Dictionary, Locale } from "@/i18n";
import { whatsappLink } from "@/lib/site";
import { CtaButton } from "./ui";
import { CheckIcon, WhatsAppIcon } from "./Icons";

type Status = "idle" | "sending" | "success" | "error";

export function BookingForm({
  dict,
  locale,
  initialAccommodation = "any",
}: {
  dict: Dictionary;
  locale: Locale;
  initialAccommodation?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [touched, setTouched] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    arrivalDate: "",
    departureDate: "",
    guests: 2,
    accommodation: initialAccommodation,
    message: "",
  });

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  const valid =
    form.name.trim().length > 1 && emailValid && form.phone.trim().length > 5 && form.message.trim().length > 3;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched(true);
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, locale }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-line bg-cream p-8 sm:p-10">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold-deep">
          <CheckIcon className="h-5 w-5" />
        </span>
        <h3 className="mt-6 font-display text-[1.9rem] leading-tight text-brown">
          {dict.contact.successTitle}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">{dict.contact.successText}</p>
        <p className="mt-6 text-sm text-brown">{dict.contact.successNext}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <CtaButton
            href={whatsappLink(
              `Hello ${dict.business.name}, my name is ${form.name}. ${form.message}`,
            )}
            variant="sand"
          >
            {dict.ui.whatsappUs}
          </CtaButton>
          <CtaButton variant="ghost-dark" onClick={() => setStatus("idle")} arrow={false}>
            {dict.contact.formTitle}
          </CtaButton>
        </div>
      </div>
    );
  }

  const showError = touched && !valid;

  return (
    <form onSubmit={onSubmit} noValidate className="border border-line bg-paper p-6 sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="bk-name" className="field-label">
            {dict.contact.labels.name} <span aria-hidden="true" className="text-gold">*</span>
          </label>
          <input
            id="bk-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="field"
            placeholder={dict.contact.labels.namePh}
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={showError && form.name.trim().length < 2}
          />
        </div>

        <div>
          <label htmlFor="bk-email" className="field-label">
            {dict.contact.labels.email} <span aria-hidden="true" className="text-gold">*</span>
          </label>
          <input
            id="bk-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="field"
            placeholder={dict.contact.labels.emailPh}
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={showError && !emailValid}
          />
        </div>

        <div>
          <label htmlFor="bk-phone" className="field-label">
            {dict.contact.labels.phone} <span aria-hidden="true" className="text-gold">*</span>
          </label>
          <input
            id="bk-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            className="field"
            placeholder={dict.contact.labels.phonePh}
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={showError && form.phone.trim().length < 6}
          />
        </div>

        <div>
          <label htmlFor="bk-arrival" className="field-label">
            {dict.contact.labels.arrival}
          </label>
          <input
            id="bk-arrival"
            name="arrivalDate"
            type="date"
            className="field"
            value={form.arrivalDate}
            onChange={(e) => set("arrivalDate", e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="bk-departure" className="field-label">
            {dict.contact.labels.departure}
          </label>
          <input
            id="bk-departure"
            name="departureDate"
            type="date"
            className="field"
            value={form.departureDate}
            onChange={(e) => set("departureDate", e.target.value)}
          />
        </div>

        <div>
          <label htmlFor="bk-guests" className="field-label">
            {dict.contact.labels.guests}
          </label>
          <select
            id="bk-guests"
            name="guests"
            className="field"
            value={form.guests}
            onChange={(e) => set("guests", Number(e.target.value))}
          >
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="bk-accommodation" className="field-label">
            {dict.contact.labels.accommodation}
          </label>
          <select
            id="bk-accommodation"
            name="accommodation"
            className="field"
            value={form.accommodation}
            onChange={(e) => set("accommodation", e.target.value)}
          >
            {dict.contact.selectOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="bk-message" className="field-label">
            {dict.contact.labels.message} <span aria-hidden="true" className="text-gold">*</span>
          </label>
          <textarea
            id="bk-message"
            name="message"
            rows={5}
            required
            className="field resize-y"
            placeholder={dict.contact.labels.messagePh}
            value={form.message}
            onChange={(e) => set("message", e.target.value)}
            aria-invalid={showError && form.message.trim().length < 4}
          />
        </div>
      </div>

      {showError && (
        <p role="alert" className="mt-5 text-sm text-[#8f4a2e]">
          {dict.contact.validation}
        </p>
      )}
      {status === "error" && !showError && (
        <p role="alert" className="mt-5 text-sm text-[#8f4a2e]">
          {dict.contact.errorTitle} {dict.contact.errorText}
        </p>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex flex-1 items-center justify-center gap-2.5 bg-brown px-7 py-3.5 text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-paper transition-all duration-300 hover:bg-gold-deep disabled:opacity-60"
        >
          {status === "sending" ? dict.ui.sending : dict.ui.sendInquiry}
        </button>
        <CtaButton
          href={whatsappLink(
            `Hello ${dict.business.name}, my name is ${form.name || "…"}. ${form.message || "I would like to book a stay in Merzouga."}`,
          )}
          variant="ghost-dark"
          arrow={false}
          className="flex-1"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {dict.ui.whatsappUs}
        </CtaButton>
      </div>
    </form>
  );
}
