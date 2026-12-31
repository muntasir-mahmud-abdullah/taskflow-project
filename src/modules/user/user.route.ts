import { Router } from "express";
import { validateRequst } from "../../middlewares/validateRequest";
import * as userController from "./user.controller";
import { createUserSchema } from "./user.validation";
export const userRoutes = Router();
userRoutes.post(
	"/",
	validateRequst(createUserSchema),
	userController.createUser,
);
userRoutes.get("/", userController.getAllUsers);
userRoutes.get("/:id", userController.getSingleUser);
userRoutes.patch("/:id", userController.updateUser);
userRoutes.delete("/:id", userController.deleteUser);
