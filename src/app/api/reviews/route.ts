import { NextResponse } from "next/server";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { reviews } from "@/db/schema";
import { isLocale } from "@/i18n";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db
      .select({
        id: reviews.id,
        name: reviews.name,
        rating: reviews.rating,
        body: reviews.body,
        createdAt: reviews.createdAt,
      })
      .from(reviews)
      .where(eq(reviews.status, "published"))
      .orderBy(desc(reviews.createdAt))
      .limit(60);

    return NextResponse.json({
      reviews: rows.map((row) => ({
        id: row.id,
        name: row.name,
        rating: row.rating,
        body: row.body,
        createdAt: row.createdAt.toISOString(),
      })),
    });
  } catch {
    return NextResponse.json({ reviews: [] });
  }
}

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
  const body = String(data.body ?? data.review ?? "").trim();
  const rating = Number(data.rating);
  const locale = isLocale(String(data.locale)) ? String(data.locale) : "en";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ error: "A valid name is required" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    return NextResponse.json({ error: "A valid email is required" }, { status: 400 });
  }
  if (body.length < 10 || body.length > 4000) {
    return NextResponse.json({ error: "Review text is too short or too long" }, { status: 400 });
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 });
  }

  try {
    const inserted = await db
      .insert(reviews)
      .values({ name, email, body, rating, locale, status: "published" })
      .returning({ id: reviews.id, createdAt: reviews.createdAt });

    return NextResponse.json(
      { ok: true, id: inserted[0]?.id, createdAt: inserted[0]?.createdAt ?? null },
      { status: 201 },
    );
  } catch {
    return NextResponse.json({ error: "Could not save the review" }, { status: 500 });
  }
}
