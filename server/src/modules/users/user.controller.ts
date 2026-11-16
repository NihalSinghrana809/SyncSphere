import type {Request,Response} from "express";
import {logger} from "../../config/logger.js";
import {HttpError} from "../../utils/errors.util.js";
import type {CustomRequest} from "../auth/auth.types.js";
import * as userService from "./user.service.js";
import {parseProfileUpdate,parseUsernameParam} from "./user.validation.js";

export const getMyProfile=async(req:Request,res:Response)=>{
	const authReq=req as CustomRequest;
	try{
		const userId=authReq.user?.id;
		if(!userId){
			return res.status(401).json({
				success: false,
				message: "Unauthorized"
			});
		}
		const data=await userService.getMyProfile(userId);
		return res.status(200).json({
			success:true,
			message:"Profile fetched successfully",
			data
		});
	}
	catch(error){
		logger.error("Get my profile error:",error);
		if(error instanceof HttpError){
			return res.status(error.statusCode).json({
				success: false,
				message: error.message
			});
		}
		return res.status(500).json({
			success: false,
			message: "Internal server error"
		});
	}
};

export const updateMyProfile=async(req:Request,res:Response)=>{
	const authReq=req as CustomRequest;
	try{
		const userId=authReq.user?.id;
		if(!userId){
			return res.status(401).json({
				success: false,
				message: "Unauthorized"
			});
		}
		const parsed=parseProfileUpdate(req.body);
		if(!parsed.ok){
			return res.status(400).json({
				success: false,
				message: parsed.message
			});
		}
		const data=await userService.updateMyProfile(
			userId,
			parsed.updates,
			parsed.username,
		);
		return res.status(200).json({
			success: true,
			message: "Profile updated successfully",
			data
		});
	}
	catch(error:any){
		logger.error("Update profile error:",error);
		if(error instanceof HttpError){
			return res.status(error.statusCode).json({
				success: false,
				message: error.message
			});
		}
		if(error.code===11000){
			return res.status(409).json({
				success: false,
				message: "Username already exists"
			});
		}
		if(error.name==="ValidationError"){
			return res.status(400).json({
				success: false,
				message: error.message
			});
		}
		return res.status(500).json({
			success: false,
			message: "Internal server error"
		});
	}
};

export const getUserProfile=async(req:Request,res:Response)=>{
	try{
		const username=parseUsernameParam(req.params.username);
		if(!username){
			return res.status(400).json({
				success: false,
				message: "Username is required"
			});
		}
		const data=await userService.getUserProfile(username);
		return res.status(200).json({
			success: true,
			message: "User profile fetched successfully",
			data
		});
	}
	catch(error){
		logger.error("Get user profile error:",error);
		if(error instanceof HttpError){
			return res.status(error.statusCode).json({
				success: false,
				message: error.message
			});
		}
		return res.status(500).json({
			success: false,
			message: "Internal server error"
		});
	}
};
