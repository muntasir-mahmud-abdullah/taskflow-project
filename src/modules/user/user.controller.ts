import type { Request, Response } from "express";
import { success, z } from "zod";
import * as userService from "./user.service";
import { createUserSchema } from "./user.validation";

export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers();
	res.status(200).json({
		success: true,
		message: "users retrieved successfully",
		data: users,
	});
};
export const getSingleUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id);
	const user = await userService.getSingleUser(id);
	if (!user) {
		res.status(404).json({
			success: false,
			message: "user not found",
		});
		return;
	}
	res.status(200).json({
		success: true,
		message: "user retrieved successfully",
		data: user,
	});
};
export const createUser = async (req: Request, res: Response) => {
	const parsed = createUserSchema.safeParse(req.body);
	if (!parsed.success) {
		res.status(400).json({
			success: false,
			message: parsed.error?.issues[0]?.message ?? "validation failed",
			error: z.flattenError(parsed.error),
		});
		return;
	}

	const result = await userService.createUser(req.body);
	if (!result.ok) {
		res.status(409).json({
			success: false,
			message: result.error,
		});
		return;
	}
	res.status(201).json({
		success: true,
		message: "user created successfully",
		data: result.data,
	});
};
export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id);
	const result = await userService.updateUser(req.body, id);
	const statusCode = result.reason === "NOT_FOUND" ? 404 : 409;
	if (!result.ok) {
		res.status(statusCode).json({
			success: false,
			message: result.error,
		});
		return;
	}
	res.status(200).json({
		success: true,
		message: "user updated successfully",
		data: result,
	});
};
export const deleteUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id);
	const user = await userService.deleteUser(id);
	if (!user) {
		res.status(404).json({
			success: false,
			message: "User not found",
		});
		return;
	}
	res.status(200).json({
		success: true,
		message: "User deleted successfully",
		data: user,
	});
};
