import type {ActivityType} from "../activities/activity.constants.js";

export interface AnalyticsFilters{
	userId:string;
	type?:ActivityType | undefined;
	startDate?:Date | undefined;
	endDate?:Date | undefined;
}

export interface WeeklyAnalyticsFilters extends AnalyticsFilters{
	weekStart:Date;
	weekEnd:Date;
}

export interface MonthlyAnalyticsFilters extends AnalyticsFilters{
	year:number;
}

export interface OverallStatsResponse{
	totalActivities:number;
	totalDistanceMeters:number;
	totalDurationSeconds:number;
	averageDistanceMeters:number;
	averageSpeed:number | null;
	averagePace:number | null;
}

export interface DailyActivityStats{
	date:string;
	totalActivities:number;
	totalDistanceMeters:number;
	totalDurationSeconds:number;
}

export interface WeeklyStatsResponse{
	weekStart:string;
	weekEnd:string;
	totalActivities:number;
	totalDistanceMeters:number;
	totalDurationSeconds:number;
	dailyStats:DailyActivityStats[];
}

export interface MonthlyActivityStats{
	month:number;
	totalActivities:number;
	totalDistanceMeters:number;
	totalDurationSeconds:number;
}

export interface MonthlyStatsResponse{
	year:number;
	monthlyStats:MonthlyActivityStats[];
}

export interface ActivityRecord{
	activityId:string;
	title:string;
	value:number;
	achievedAt:string;
}

export interface PersonalRecordsResponse{
	longestDistance:ActivityRecord | null;
	longestDuration:ActivityRecord | null;
	fastestSpeed:ActivityRecord | null;
	fastestPace:ActivityRecord | null;
}