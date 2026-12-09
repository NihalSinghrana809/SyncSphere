import {z} from "zod";
import {ACTIVITY_TYPES} from "../activities/activity.constants.js";

const activityTypeSchema=z.enum(ACTIVITY_TYPES);

const dateSchema=z.iso.datetime({offset:true});

const dateRangeSchema=z.object({
	startDate:dateSchema.optional(),
	endDate:dateSchema.optional()
}).refine(
	data=>!data.startDate||!data.endDate||new Date(data.startDate)<=new Date(data.endDate),
	{
		message:"startDate must be before or equal to endDate",
		path:["endDate"]
	}
);

export const overallStatsQuerySchema=dateRangeSchema.extend({
	type:activityTypeSchema.optional()
});

export const weeklyStatsQuerySchema=z.object({
	type:activityTypeSchema.optional(),
	weekStart:dateSchema,
	weekEnd:dateSchema
}).refine(
	data=>new Date(data.weekStart)<=new Date(data.weekEnd),
	{
		message:"weekStart must be before or equal to weekEnd",
		path:["weekEnd"]
	}
);

export const monthlyStatsQuerySchema=z.object({
	type:activityTypeSchema.optional(),
	year:z.coerce.number().int().min(2000).max(2100)
});

export const personalRecordsQuerySchema=z.object({
	type:activityTypeSchema.optional()
});

export type OverallStatsQuery=z.infer<typeof overallStatsQuerySchema>;
export type WeeklyStatsQuery=z.infer<typeof weeklyStatsQuerySchema>;
export type MonthlyStatsQuery=z.infer<typeof monthlyStatsQuerySchema>;
export type PersonalRecordsQuery=z.infer<typeof personalRecordsQuerySchema>;