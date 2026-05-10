import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

const siteAnnouncementsTable = pgTable("site_announcements", {
  id: uuid("id").primaryKey().defaultRandom(),
  content: text("content").notNull(),
  expiresAt: timestamp("expires_at", { mode: "date" }),
  createdBy: uuid("created_by"),
  createdAt: timestamp("created_at", { mode: "date" }).notNull().defaultNow(),
});

export default siteAnnouncementsTable;
