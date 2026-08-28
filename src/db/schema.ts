import {
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

/**
 * Guest reviews submitted through the "Share your experience" form.
 * Nothing is seeded — the list only ever contains real guest submissions.
 */
export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 180 }).notNull(),
  rating: integer("rating").notNull(),
  body: text("body").notNull(),
  locale: varchar("locale", { length: 8 }).notNull().default("en"),
  status: varchar("status", { length: 16 }).notNull().default("published"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/** Booking enquiries submitted through the contact / booking form. */
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  email: varchar("email", { length: 180 }).notNull(),
  phone: varchar("phone", { length: 60 }).notNull(),
  arrivalDate: varchar("arrival_date", { length: 20 }),
  departureDate: varchar("departure_date", { length: 20 }),
  guests: integer("guests").notNull().default(2),
  accommodation: varchar("accommodation", { length: 80 }),
  message: text("message"),
  locale: varchar("locale", { length: 8 }).notNull().default("en"),
  status: varchar("status", { length: 16 }).notNull().default("new"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Review = typeof reviews.$inferSelect;
export type NewReview = typeof reviews.$inferInsert;
export type Inquiry = typeof inquiries.$inferSelect;
export type NewInquiry = typeof inquiries.$inferInsert;
