import {apiRequest} from "../../../services/api/client";
import type {CurrentUserResponse,LoginResponse,RegisterResponse} from "../types/auth";

export const loginUser=(email:string,password:string)=>
	apiRequest<LoginResponse>("/api/auth/login", {
		method:"POST",
		body:JSON.stringify({email,password}),
	});

export const registerUser=(
	username:string,
	email:string,
	password:string,
)=>
	apiRequest<RegisterResponse>("/api/auth/signup",{
		method:"POST",
		body:JSON.stringify({username,email,password}),
	});

export const getCurrentUser=(token:string)=>
	apiRequest<CurrentUserResponse>("/api/auth/me",{
		method:"GET",
		headers:{
			Authorization:`Bearer ${token}`,
		},
	});
