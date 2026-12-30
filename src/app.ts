import cookieParser from "cookie-parser";
import cors from "cors";
import { eq } from "drizzle-orm";
import express, { type Request, type Response } from "express";
import { db } from "./db";
import { userTable } from "./db/schema/user";
import {
	createUser,
	deleteUser,
	getAllUsers,
	getSingleUser,
	updateUser,
} from "./modules/user/user.repository";
import { userRoutes } from "./modules/user/user.route";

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
app.use("/api/users",userRoutes);
