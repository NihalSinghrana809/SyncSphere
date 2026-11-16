import type {NextFunction,Request,Response} from "express";
import type {ZodType} from "zod";
import { getErrorMessage } from "../utils/errors.util.js";

export const validateBody=(schema:ZodType)=>(req:Request,res:Response,next:NextFunction)=>{
	try{
		req.body=schema.parse(req.body);
		return next();
	}
	catch(error){
		return res.status(400).json({
			message: getErrorMessage(error),
		});
	}
};
