import type {Request} from "express";

export interface AuthPayload{
	sub: string;
	email: string;
	username?: string;
}

export interface AuthenticatedUser{
	id: string;
	email: string;
	username?: string;
}

export interface CustomRequest extends Request{
	user?:AuthenticatedUser;
}

export interface AuthResult{
	token: string;
	user:{
		id: string;
		email: string;
		username: string;
	};
}
