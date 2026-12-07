import {Schema,model} from "mongoose";
import type {IActivity} from "./activity.types.js";
import {ACTIVITY_TYPES,ACTIVITY_VISIBILITY} from "./activity.constants.js";

const activitySchema=new Schema<IActivity>({
	userId:{
		type:Schema.Types.ObjectId,
		ref:"User",
		required:true
	},
	type:{
		type:String,
		enum:ACTIVITY_TYPES,
		required:true
	},
	title:{
		type:String,
		required:true,
		trim:true
	},
	description:{
		type:String,
		trim:true
	},
	distanceMeters:{
		type:Number,
		min:0,
		required:true
	},
	durationSeconds:{
		type:Number,
		min:0,
		required:true
	},
	averageSpeed:{
		type:Number,
		min:0
	},
	averagePace:{
		type:Number,
		min:0
	},
	calories:{
		type:Number,
		min:0
	},
	startedAt:{
		type:Date,
		required:true
	},
	completedAt:{
		type:Date
	},
	visibility:{
		type:String,
		enum:ACTIVITY_VISIBILITY,
		default:"private"
	}
},{
	timestamps:true
});

activitySchema.index({userId:1,startedAt:-1,_id:-1});
activitySchema.index({visibility:1,startedAt:-1});

const Activity=model<IActivity>("Activity",activitySchema);

export default Activity;