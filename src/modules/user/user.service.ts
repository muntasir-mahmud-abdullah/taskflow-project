import * as userRepository from "../user/user.repository";
import type {
	createUserInputType,
	updateUserInputType,
} from "./user.validation";
export const getAllUsers = () => {
	return userRepository.getAllUsers();
};
export const getSingleUser = (id: number) => {
	return userRepository.getSingleUser(id);
};
export const createUser = async (payload: createUserInputType) => {
	const existingUser = await userRepository.findUserByEmail(payload.email);
	if (existingUser) {
		return { ok: false as const, error: "email already in use" };
	}
	const user = await userRepository.createUser(payload);
	return { ok: true as const, data: user };
};
export const updateUser = async (payload: updateUserInputType, id: number) => {
	const existingUser = await getSingleUser(id);
	if (!existingUser) {
		return {
			ok: false,
			reason: "NOT_FOUND" as const,
			error: "user not found",
		};
	}
	if (payload.email !== undefined) {
		const emailOwner = await userRepository.findUserByEmail(payload.email);
		if (emailOwner && emailOwner.id !== id) {
			return {
				ok: false as const,
				reason: "EMAIL_TAKEN" as const,
				error: "email is already taken",
			};
		}
	}
	const updatedUser = await userRepository.updateUser(payload, id);
	if (!updatedUser) {
		return {
			ok: false,
			reason: "NOT_FOUND" as const,
			error: "user not found",
		};
	}
	return { ok: true as const, data: updatedUser };
};
export const deleteUser = (id: number) => {
	return userRepository.deleteUser(id);
};
