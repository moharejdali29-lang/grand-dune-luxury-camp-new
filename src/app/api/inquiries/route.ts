import { NextResponse } from "next/server";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { isLocale } from "@/i18n";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const data = payload as Record<string, unknown>;
  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const phone = String(data.phone ?? "").trim();
  const message = String(data.message ?? "").trim();
  const arrivalDate = String(data.arrivalDate ?? "").trim().slice(0, 20);
  const departureDate = String(data.departureDate ?? "").trim().slice(0, 20);
  const accommodation = String(data.accommodation ?? "").trim().slice(0, 80);
  const guestsRaw = Number(data.guests);
  const guests = Number.isFinite(guestsRaw) ? Math.min(Math.max(1, Math.round(guestsRaw)), 30) : 2;
  const locale = isLocale(String(data.locale)) ? String(data.locale) : "en";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ error: "A valid name is required" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
  }
  if (phone.length < 6 || phone.length > 60) {
    return NextResponse.json({ error: "A valid phone or WhatsApp number is required" }, { status: 400 });
  }
  if (message.length < 4 || message.length > 4000) {
    return NextResponse.json({ error: "Please add a short message" }, { status: 400 });
  }

  try {
    const inserted = await db
      .insert(inquiries)
      .values({
        name,
        email,
        phone,
        message,
        arrivalDate: arrivalDate || null,
        departureDate: departureDate || null,
        accommodation: accommodation || null,
        guests,
        locale,
      })
      .returning({ id: inquiries.id });

    return NextResponse.json({ ok: true, id: inserted[0]?.id }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not save the inquiry" }, { status: 500 });
  }
}
