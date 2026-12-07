import type {Types} from "mongoose";
import type {ActivityType,ActivityVisibility} from "./activity.constants.js";

export interface IActivity{
	userId:Types.ObjectId;
	type:ActivityType;
	title:string;
	description?:string;
	distanceMeters:number;
	durationSeconds:number;
	averageSpeed?:number;
	averagePace?:number;
	calories?:number;
	startedAt:Date;
	completedAt?:Date;
	visibility:ActivityVisibility;
	createdAt:Date;
	updatedAt:Date;
}

export interface ActivityCursor{
	startedAt:Date;
	id:Types.ObjectId;
}