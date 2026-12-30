import type { NewUser, updatedUser } from "../../db/schema/user";
import * as userRepository from "../user/user.repository";
export const getAllUsers = () => {
	return userRepository.getAllUsers();
};
export const getSingleUser = (id: number) => {
	return userRepository.getSingleUser(id);
};
export const createUser = async (payload: NewUser) => {
	const existingUser = await userRepository.findUserByEmail(payload.email);
	if (existingUser) {
		return { ok: false as const, error: "email already in use" };
	}
	const user = await userRepository.createUser(payload);
	return { ok: true as const, data: user };
};
export const updateUser = (payload: updatedUser, id: number) => {
	return userRepository.updateUser(payload, id);
};
export const deleteUser = (id: number) => {
	return userRepository.deleteUser(id);
};
