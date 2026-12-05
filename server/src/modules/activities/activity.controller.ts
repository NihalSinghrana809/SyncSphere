import type {Response,NextFunction} from "express";
import type {CustomRequest} from "../auth/auth.types.js";
import activityService from "./activity.service.js";

const parseActivityId=(req:CustomRequest):string|null=>{
	const id=req.params.id;
	return typeof id==="string"&&id?id:null;
};

const createActivity=async(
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

		const activity=await activityService.createActivity(
			req.body,
			req.user.id
		);

		res.status(201).json({
			success:true,
			message:"Activity created successfully",
			data:activity
		});
	}catch(error){
		next(error);
	}
};

const getUserActivities=async(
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

		const activities=await activityService.getMyActivities(req.user.id);

		res.status(200).json({
			success:true,
			message:"Activities retrieved successfully",
			data:activities
		});
	}catch(error){
		next(error);
	}
};

const getActivityById=async(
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

		const id=parseActivityId(req);
		if(!id){
			res.status(400).json({
				success:false,
				message:"Invalid activity ID"
			});
			return;
		}

		const activity=await activityService.getActivityById(
			id,
			req.user.id
		);

		res.status(200).json({
			success:true,
			message:"Activity retrieved successfully",
			data:activity
		});
	}catch(error){
		next(error);
	}
};

const updateActivity=async(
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

		const id=parseActivityId(req);
		if(!id){
			res.status(400).json({
				success:false,
				message:"Invalid activity ID"
			});
			return;
		}

		const activity=await activityService.updateActivity(
			id,
			req.user.id,
			req.body
		);

		res.status(200).json({
			success:true,
			message:"Activity updated successfully",
			data:activity
		});
	}catch(error){
		next(error);
	}
};

const deleteActivity=async(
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

		const id=parseActivityId(req);
		if(!id){
			res.status(400).json({
				success:false,
				message:"Invalid activity ID"
			});
			return;
		}

		const activity=await activityService.deleteActivity(
			id,
			req.user.id
		);

		res.status(200).json({
			success:true,
			message:"Activity deleted successfully",
			data:activity
		});
	}catch(error){
		next(error);
	}
};

const activityController={
	createActivity,
	getUserActivities,
	getActivityById,
	updateActivity,
	deleteActivity
};

export default activityController;