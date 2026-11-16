import {z} from "zod";

export const registerSchema=z.object({
	email:z.string().trim().email("Invalid email format"),
	password:z.string().min(8,"Password must be at least 8 characters long"),
	username:z
		.string()
		.trim()
		.min(3,"Username must be at least 3 characters long")
		.max(30,"Username must be at most 30 characters long"),
});

export const loginSchema=z.object({
	email:z.string().trim().email("Invalid email format"),
	password:z.string().min(8,"Password must be at least 8 characters long"),
});

export type RegisterInput=z.infer<typeof registerSchema>;
export type LoginInput=z.infer<typeof loginSchema>;
