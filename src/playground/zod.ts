import { z } from "zod";
import { createUserSchema } from "../modules/user/user.validation";

const nameSchema = z.string().trim().min(1).max(255);
const good = nameSchema.safeParse(" Rahim ");
const bad = nameSchema.safeParse("   ");
console.log(good);
console.log(bad.error?.issues);

const result = createUserSchema.safeParse({
	name: " Muntasir Mahmud",
	age: 25,
	email: "MuntasirM525@gmail.com",
	role: "admin",
});
console.log(result);
