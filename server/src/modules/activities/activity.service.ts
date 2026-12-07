import {Types,type HydratedDocument} from "mongoose";
import {HttpError} from "../../utils/errors.util.js";
import activityRepository from "./activity.repository.js";
import type {ActivityCursor,IActivity} from "./activity.types.js";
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

interface PaginatedActivities{
	activities:HydratedDocument<IActivity>[];
	pagination:{
		limit:number;
		hasMore:boolean;
		nextCursor:string|null;
	};
}

const getMyActivities=async({
	userId,
	limit,
	cursor
}:{
	userId:string;
	limit:number;
	cursor?:string|undefined;
}):Promise<PaginatedActivities>=>{
	const objectId=validateObjectId(userId,"user ID");
	const decodedCursor=cursor?decodeCursor(cursor):undefined;

	const activities=await activityRepository.findPaginatedByUserId(
		objectId,
		limit,
		decodedCursor
	);

	const hasMore=activities.length>limit;
	const page=hasMore?activities.slice(0,limit):activities;
	const lastActivity=page.at(-1);

	return {
		activities:page,
		pagination:{
			limit,
			hasMore,
			nextCursor:hasMore&&lastActivity?encodeCursor(lastActivity):null
		}
	};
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

class InvalidCursorError extends ActivityServiceError{
	constructor(){
		super("Invalid pagination cursor",400,"INVALID_CURSOR");
		this.name="InvalidCursorError";
	}
}

const encodeCursor=(activity:HydratedDocument<IActivity>):string=>{
	return Buffer.from(JSON.stringify({
		startedAt:activity.startedAt.toISOString(),
		id:activity._id.toString()
	})).toString("base64url");
};

const decodeCursor=(cursor:string):ActivityCursor=>{
	try{
		const decoded=JSON.parse(
			Buffer.from(cursor,"base64url").toString("utf8")
		);
		if(
			typeof decoded.startedAt!=="string"||
			typeof decoded.id!=="string"||
			!Types.ObjectId.isValid(decoded.id)
		){
			throw new InvalidCursorError();
		}
		const startedAt=new Date(decoded.startedAt);
		if(Number.isNaN(startedAt.getTime())){
			throw new InvalidCursorError();
		}
		return {
			startedAt,
			id:new Types.ObjectId(decoded.id)
		};
	}
	catch(error){
		if(error instanceof InvalidCursorError){
			throw error;
		}
		throw new InvalidCursorError();
	}
};

const activityService={
	createActivity,
	getActivityById,
	getMyActivities,
	updateActivity,
	deleteActivity
};

export default activityService;