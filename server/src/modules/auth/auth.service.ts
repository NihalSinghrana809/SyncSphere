import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {env} from "../../config/env.js";
import {ACCESS_TOKEN_TTL,PASSWORD_SALT_ROUNDS} from "../../constants/index.js";
import {userRepository} from "../users/user.repository.js";
import {ensureProfile} from "../users/user.service.js";
import type {AuthResult} from "./auth.types.js";
import type {LoginInput,RegisterInput} from "./auth.validation.js";

type TokenSubject={
	id: string;
	email: string;
	username: string;
};

function issueToken(subject:TokenSubject):string{
	return jwt.sign(
		{
			sub: subject.id,
			email: subject.email,
			username: subject.username,
		},
		env.JWT_SECRET||"syncsphere-secret",
		{expiresIn:ACCESS_TOKEN_TTL},
	);
}

export async function register(user:RegisterInput):Promise<AuthResult>{
	const sanitizedEmail=user.email.trim().toLowerCase();
	const sanitizedUsername=user.username.trim();
	const existingUser=await userRepository.findByEmailOrUsername(
		sanitizedEmail,
		sanitizedUsername,
	);
	if(existingUser){
		throw new Error("User already exists with that email or username");
	}
	const hashedPassword=await bcrypt.hash(user.password, PASSWORD_SALT_ROUNDS);
	const createdUser=await userRepository.createUser({
		email: sanitizedEmail,
		username: sanitizedUsername,
		password: hashedPassword,
	});
	await ensureProfile(createdUser._id,createdUser.username);
	const userData={
		id: createdUser._id.toString(),
		email: createdUser.email,
		username: createdUser.username,
	};
	return {
		token: issueToken(userData),
		user: userData,
	};
}

export async function login(user:LoginInput):Promise<AuthResult>{
	if(!user?.email||!user?.password){
		throw new Error("Email and password are required");
	}
	const sanitizedEmail=user.email.trim().toLowerCase();
	const foundUser=await userRepository.findByEmailWithPassword(sanitizedEmail);
	if(!foundUser){
		throw new Error("Invalid email or password");
	}
	const isPasswordValid=await foundUser.comparePassword(user.password);
	if(!isPasswordValid){
		throw new Error("Invalid email or password");
	}
	await ensureProfile(foundUser._id,foundUser.username);
	const userData={
		id: foundUser._id.toString(),
		email: foundUser.email,
		username: foundUser.username,
	};
	return {
		token: issueToken(userData),
		user: userData,
	};
}
