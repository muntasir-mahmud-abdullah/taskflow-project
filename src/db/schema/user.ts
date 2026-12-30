import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

export const userTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 255 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 255 }).notNull().unique(),
	phone: varchar({ length: 20 }).unique(),
	createdAt: timestamp('created_at',{withTimezone: true}).notNull().defaultNow()
});

export type User = typeof userTable.$inferSelect;
export type NewUser = typeof userTable.$inferInsert;
export type updatedUser = Partial<NewUser>;
