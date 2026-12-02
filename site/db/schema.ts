import { integer, real, sqliteTable, text, primaryKey } from "drizzle-orm/sqlite-core";

export const restaurants = sqliteTable("restaurants", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  mapsUrl: text("maps_url").notNull(),
  placeId: text("place_id").unique(),
  budgetTwd: integer("budget_twd"),
  rating: integer("rating"),
  notes: text("notes"),
});

export const locations = sqliteTable("locations", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  latitude: real("latitude"),
  longitude: real("longitude"),
});

export const tags = sqliteTable("tags", {
  id: text("id").primaryKey(),
  name: text("name").notNull().unique(),
});

export const restaurantTags = sqliteTable("restaurant_tags", {
  restaurantId: text("restaurant_id").notNull().references(() => restaurants.id, { onDelete: "cascade" }),
  tagId: text("tag_id").notNull().references(() => tags.id, { onDelete: "cascade" }),
}, (table) => [primaryKey({ columns: [table.restaurantId, table.tagId] })]);
