import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const comments = pgTable("comments", {
  id: serial().primaryKey(),
  content: text().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
