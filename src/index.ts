import { eq } from "drizzle-orm";
import { db } from "./db";
import { userTable } from "./db/schema/user";

//! sql queries to insert,get,update,delete user data test

const main = async () => {
	try {
		await db
			.delete(userTable)
			.where(eq(userTable.email, "abdullah8@gmail.com"));
		const [updated] = await db
			.update(userTable)
			.set({ age: 35 })
			.where(eq(userTable.email, "abdullah3@gmail.com"))
			.returning();
		console.log("updated: ", updated);
		const users = await db.select().from(userTable);
		console.log("all:", users);
		const [user] = await db
			.select()
			.from(userTable)
			.where(eq(userTable.email, "abdullah3@gmail.com"));
		if (!user) {
			console.log("user not found");
		} else {
			console.log(user.name);
		}

		const [created] = await db
			.insert(userTable)
			.values({ name: "Abdullah", age: 29, email: "abdullah8@gmail.com" })
			.returning();
		console.log("created: ", created);
		//!  database connection test
		const result = await db.execute<{ now: Date }>("select now()");
		console.log("database connected successfully");
		console.log(result.rows);
	} catch (error) {
		console.error("database connection failed: ", error);
		process.exitCode = 1;
	} finally {
		await db.$client.end();
	}
};

main();
