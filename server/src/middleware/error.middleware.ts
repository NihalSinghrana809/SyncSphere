import type {NextFunction,Request,Response} from "express";
import { logger } from "../config/logger.js";
import { HttpError } from "../utils/errors.util.js";

export const errorMiddleware=(error:unknown,_req:Request,res:Response,next:NextFunction)=>{
	if(res.headersSent){
		return next(error);
	}
	logger.error("Unhandled error:",error);
	const statusCode=error instanceof HttpError?error.statusCode:500;
	const message=error instanceof HttpError?error.message:"Internal server error";
	return res.status(statusCode).json({
		success: false,
		message,
	});
};
