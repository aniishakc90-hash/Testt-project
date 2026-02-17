import { PgTable, serial } from "drizzle-orm/pg-core";

const posts = new PgTable("posts", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
});