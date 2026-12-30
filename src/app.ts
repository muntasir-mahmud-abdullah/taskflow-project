import cookieParser from "cookie-parser";
import cors from "cors";
import { eq } from "drizzle-orm";
import express, { type Request, type Response } from "express";
import { db } from "./db";
import { userTable } from "./db/schema/user";

export const app = express();

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is root route",
		author: "PH",
	});
});
app.get("/api/users", async (_req: Request, res: Response) => {
	const users = await db.select().from(userTable);
	console.log(users);
	res.status(200).json({
		success: true,
		message: "users retrieved successfully",
		data: users,
	});
});
app.get("/api/users/:id", async (req: Request, res: Response) => {
	const id = Number(req.params.id);
	const [user] = await db.select().from(userTable).where(eq(userTable.id, id));
	if (!user) {
		res.status(404).json({
			success: false,
			message: "user not found",
		});
	}
	res.status(200).json({
		success: true,
		message: "user retrieved successfully",
		data: user,
	});
});
app.post("/api/users", async (req: Request, res: Response) => {
	const result = await db.insert(userTable).values(req.body).returning();
	res.status(201).json({
		success: true,
		message: "user created successfully",
		data: result[0],
	});
});
app.patch("/api/users/:id", async (req: Request, res: Response) => {
	const id = Number(req.params.id);
	const [updatedUser] = await db
		.update(userTable)
		.set(req.body)
		.where(eq(userTable.id, id))
		.returning();
	if (!updatedUser) {
		res.status(404).json({
			success: false,
			message: "User not found",
		});
		return;
	}
	res.status(201).json({
		success: true,
		message: "user updated successfully",
		data: updatedUser,
	});
});
app.delete("/api/users/:id", async (req: Request, res: Response) => {
	const id = Number(req.params.id);
	const result = await db.delete(userTable).where(eq(userTable.id, id));
	if (!result.rowCount) {
		res.status(404).json({
			success: false,
			message: "User not found",
		});
		return;
	}
	res.status(200).json({
		success: true,
		message: "Üser deleted successfully",
	});
});
