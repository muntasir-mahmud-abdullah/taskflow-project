import { z } from "zod";

export const createUserSchema = z.object({
	name: z
		.string({ error: "name must be string" })
		.trim()
		.min(1, { error: "name must be at least one character" }),
	age: z
		.number({ error: "age must be a number" })
		.min(0, { error: "age must be greater than 0" }),
	email: z
		.email({ error: "email is not valid" })
		.toLowerCase()
		.max(255, "email is not valid"),
});

export const updateUserSchema = createUserSchema
	.exactPartial()
	.refine((data) => Object.keys(data).length > 0, {
		error: "at least one field required to update user",
	});
export type createUserInputType = z.infer<typeof createUserSchema>;
export type updateUserInputType = z.infer<typeof updateUserSchema>;
