import type {Request,Response} from "express";
import {AUTH_COOKIE_NAME} from "../../constants/index.js";
import {getErrorMessage} from "../../utils/errors.util.js";
import * as authService from "./auth.service.js";
import type {CustomRequest} from "./auth.types.js";
import type {LoginInput,RegisterInput} from "./auth.validation.js";

export const loginOne=async(req:Request,res:Response)=>{
	try{
		const result=await authService.login(req.body as LoginInput);
		res.status(200).json({
			message: "Login successful",
			...result,
		});
	}
	catch(error){
		return res.status(400).json({
			message: getErrorMessage(error)
		});
	}
};

export const registerOne=async(req:Request,res:Response)=>{
	try{
		const result=await authService.register(req.body as RegisterInput);
		res.status(201).json({
			message: "User registered successfully",
			...result,
		});
	}
	catch(error){
		return res.status(400).json({
			message: getErrorMessage(error)
		});
	}
};

export const getCurrentUser=async(req:CustomRequest,res:Response)=>{
	if(!req.user){
		return res.status(401).json({
			message: "Unauthorized"
		});
	}
	return res.status(200).json({
		user: req.user
	});
};

export const logoutOne=(_req:Request,res:Response)=>{
	res.clearCookie(AUTH_COOKIE_NAME);
	return res.status(200).json({
		message: "Logout successful",
	});
};
