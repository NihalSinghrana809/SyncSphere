import {Types,type HydratedDocument} from "mongoose";
import {HttpError} from "../../utils/errors.util.js";
import activityRepository from "./activity.repository.js";
import type {IActivity} from "./activity.types.js";
import type {CreateActivityInput,UpdateActivityInput} from "./activity.validation.js";

type ActivityMetrics=Partial<Pick<IActivity,"averageSpeed"|"averagePace">>;

export class ActivityServiceError extends HttpError{
	constructor(
		message:string,
		statusCode:number,
		public readonly code:string
	){
		super(statusCode,message);
		this.name="ActivityServiceError";
	}
}

const validateObjectId=(id:string,field:string):Types.ObjectId=>{
	if(!/^[0-9a-fA-F]{24}$/.test(id)){
		throw new ActivityServiceError(
			`Invalid ${field}`,
			400,
			"INVALID_ID"
		);
	}
	return new Types.ObjectId(id);
};

const calculateMetrics=(
	distanceMeters:number,
	durationSeconds:number
):ActivityMetrics=>{
	if(durationSeconds<=0){
		throw new ActivityServiceError(
			"Duration must be greater than zero",
			400,
			"INVALID_DURATION"
		);
	}

	return {
		averageSpeed:distanceMeters/durationSeconds*3.6,
		...(distanceMeters>0
			?{averagePace:durationSeconds/distanceMeters*1000/60}
			:{})
	};
};

const createActivity=async(
	data:CreateActivityInput,
	userId:string
):Promise<HydratedDocument<IActivity>>=>{
	const objectId=validateObjectId(userId,"user ID");

	const metrics=calculateMetrics(
		data.distanceMeters,
		data.durationSeconds
	);

	const activityData:CreateActivityInput & ActivityMetrics={
		...data,
		...metrics
	};

	return activityRepository.create(activityData,objectId);
};

const getActivityById=async(
	id:string,
	userId:string
):Promise<HydratedDocument<IActivity>>=>{
	const activityId=validateObjectId(id,"activity ID");
	const objectId=validateObjectId(userId,"user ID");

	const activity=await activityRepository.findById(
		activityId.toString(),
		objectId
	);

	if(!activity){
		throw new ActivityServiceError(
			"Activity not found",
			404,
			"ACTIVITY_NOT_FOUND"
		);
	}

	return activity;
};

const getMyActivities=async(
	userId:string
):Promise<HydratedDocument<IActivity>[]>=>{
	const objectId=validateObjectId(userId,"user ID");

	return activityRepository.findAllByUserId(objectId);
};

const updateActivity=async(
	id:string,
	userId:string,
	data:UpdateActivityInput
):Promise<HydratedDocument<IActivity>>=>{
	const activityId=validateObjectId(id,"activity ID");
	const objectId=validateObjectId(userId,"user ID");

	const existingActivity=await activityRepository.findById(
		activityId.toString(),
		objectId
	);

	if(!existingActivity){
		throw new ActivityServiceError(
			"Activity not found",
			404,
			"ACTIVITY_NOT_FOUND"
		);
	}

	const startedAt=data.startedAt??existingActivity.startedAt;
	const completedAt=data.completedAt??existingActivity.completedAt;

	if(completedAt&&completedAt<startedAt){
		throw new ActivityServiceError(
			"Completion time cannot be before start time",
			400,
			"INVALID_ACTIVITY_DATES"
		);
	}

	const distanceMeters=data.distanceMeters??existingActivity.distanceMeters;
	const durationSeconds=data.durationSeconds??existingActivity.durationSeconds;

	const metrics=calculateMetrics(distanceMeters,durationSeconds);

	const updateData:UpdateActivityInput & ActivityMetrics={
		...data,
		...metrics
	};

	const updatedActivity=await activityRepository.updateById(
		activityId.toString(),
		objectId,
		updateData
	);

	if(!updatedActivity){
		throw new ActivityServiceError(
			"Activity not found",
			404,
			"ACTIVITY_NOT_FOUND"
		);
	}

	return updatedActivity;
};

const deleteActivity=async(
	id:string,
	userId:string
):Promise<HydratedDocument<IActivity>>=>{
	const activityId=validateObjectId(id,"activity ID");
	const objectId=validateObjectId(userId,"user ID");

	const deletedActivity=await activityRepository.deleteById(
		activityId.toString(),
		objectId
	);

	if(!deletedActivity){
		throw new ActivityServiceError(
			"Activity not found",
			404,
			"ACTIVITY_NOT_FOUND"
		);
	}

	return deletedActivity;
};

const activityService={
	createActivity,
	getActivityById,
	getMyActivities,
	updateActivity,
	deleteActivity
};

export default activityService;