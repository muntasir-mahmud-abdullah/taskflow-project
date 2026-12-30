import { eq } from "drizzle-orm";
import { db } from "../../db";
import {
	type NewUser,
	type updatedUser,
	userTable,
} from "../../db/schema/user";

export const getAllUsers = () => {
	return db.select().from(userTable);
};

export const getSingleUser = async (id: number) => {
	const [user] = await db.select().from(userTable).where(eq(userTable.id, id));
	return user;
};

export const findUserByEmail = async (email: string) => {
	const [user] = await db
		.select()
		.from(userTable)
		.where(eq(userTable.email, email));
	return user;
};

export const createUser = async (payload: NewUser) => {
	const [user] = await db.insert(userTable).values(payload).returning();
	return user;
};
export const updateUser = async (payload: updatedUser, id: number) => {
	const [user] = await db
		.update(userTable)
		.set(payload)
		.where(eq(userTable.id, id))
		.returning();
	return user;
};
export const deleteUser = async (id: number) => {
	const [user] = await db
		.delete(userTable)
		.where(eq(userTable.id, id))
		.returning();
	return user;
};
