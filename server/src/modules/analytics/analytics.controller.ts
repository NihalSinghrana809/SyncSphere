import type {Response,NextFunction} from "express";
import type {CustomRequest} from "../auth/auth.types.js";
import analyticsService from "./analytics.service.js";
import {
	overallStatsQuerySchema,
	weeklyStatsQuerySchema,
	monthlyStatsQuerySchema,
	personalRecordsQuerySchema
} from "./analytics.validations.js";

const getOverallStats=async(
	req:CustomRequest,
	res:Response,
	next:NextFunction
):Promise<void>=>{
	try{
		if(!req.user){
			res.status(401).json({
				success:false,
				message:"Authentication required"
			});
			return;
		}

		const parsed=overallStatsQuerySchema.safeParse(req.query);

		if(!parsed.success){
			res.status(400).json({
				success:false,
				message:parsed.error.issues[0]?.message??"Invalid query parameters"
			});
			return;
		}

		const stats=await analyticsService.getOverallStats(
			req.user.id,
			parsed.data
		);

		res.status(200).json({
			success:true,
			message:"Overall statistics retrieved successfully",
			data:stats
		});
	}catch(error){
		next(error);
	}
};

const getWeeklyStats=async(
	req:CustomRequest,
	res:Response,
	next:NextFunction
):Promise<void>=>{
	try{
		if(!req.user){
			res.status(401).json({
				success:false,
				message:"Authentication required"
			});
			return;
		}

		const parsed=weeklyStatsQuerySchema.safeParse(req.query);

		if(!parsed.success){
			res.status(400).json({
				success:false,
				message:parsed.error.issues[0]?.message??"Invalid query parameters"
			});
			return;
		}

		const stats=await analyticsService.getWeeklyStats(
			req.user.id,
			parsed.data
		);

		res.status(200).json({
			success:true,
			message:"Weekly statistics retrieved successfully",
			data:stats
		});
	}catch(error){
		next(error);
	}
};

const getMonthlyStats=async(
	req:CustomRequest,
	res:Response,
	next:NextFunction
):Promise<void>=>{
	try{
		if(!req.user){
			res.status(401).json({
				success:false,
				message:"Authentication required"
			});
			return;
		}

		const parsed=monthlyStatsQuerySchema.safeParse(req.query);

		if(!parsed.success){
			res.status(400).json({
				success:false,
				message:parsed.error.issues[0]?.message??"Invalid query parameters"
			});
			return;
		}

		const stats=await analyticsService.getMonthlyStats(
			req.user.id,
			parsed.data
		);

		res.status(200).json({
			success:true,
			message:"Monthly statistics retrieved successfully",
			data:stats
		});
	}catch(error){
		next(error);
	}
};

const getPersonalRecords=async(
	req:CustomRequest,
	res:Response,
	next:NextFunction
):Promise<void>=>{
	try{
		if(!req.user){
			res.status(401).json({
				success:false,
				message:"Authentication required"
			});
			return;
		}

		const parsed=personalRecordsQuerySchema.safeParse(req.query);

		if(!parsed.success){
			res.status(400).json({
				success:false,
				message:parsed.error.issues[0]?.message??"Invalid query parameters"
			});
			return;
		}

		const records=await analyticsService.getPersonalRecords(
			req.user.id,
			parsed.data
		);

		res.status(200).json({
			success:true,
			message:"Personal records retrieved successfully",
			data:records
		});
	}catch(error){
		next(error);
	}
};

const analyticsController={
	getOverallStats,
	getWeeklyStats,
	getMonthlyStats,
	getPersonalRecords
};

export default analyticsController;