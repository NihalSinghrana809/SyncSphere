import {Types} from "mongoose";
import type {PipelineStage} from "mongoose";
import Activity from "../activities/activity.model.js";
import type {
	AnalyticsFilters,
	WeeklyAnalyticsFilters,
	MonthlyAnalyticsFilters,
	OverallStatsResponse,
	WeeklyStatsResponse,
	MonthlyStatsResponse,
	DailyActivityStats,
	MonthlyActivityStats,
	PersonalRecordsResponse,
	ActivityRecord
} from "./analytics.types.js";

interface OverallStatsAggregation{
	totalActivities:number;
	totalDistanceMeters:number;
	totalDurationSeconds:number;
	averageDistanceMeters:number;
	averageSpeed:number | null;
	averagePace:number | null;
}

interface DailyStatsAggregation{
	_id:string;
	totalActivities:number;
	totalDistanceMeters:number;
	totalDurationSeconds:number;
}

interface MonthlyStatsAggregation{
	_id:number;
	totalActivities:number;
	totalDistanceMeters:number;
	totalDurationSeconds:number;
}

interface RecordAggregation{
	_id:Types.ObjectId;
	title:string;
	value:number;
	achievedAt:Date;
}

const buildMatch=(filters:AnalyticsFilters):PipelineStage.Match["$match"]=>{
	const match:PipelineStage.Match["$match"]={
		userId:new Types.ObjectId(filters.userId),
		completedAt:{$exists:true,$ne:null}
	};

	if(filters.type){
		match.type=filters.type;
	}

	if(filters.startDate||filters.endDate){
		const startedAt:Record<string,Date>={};

		if(filters.startDate){
			startedAt.$gte=filters.startDate;
		}

		if(filters.endDate){
			startedAt.$lte=filters.endDate;
		}

		match.startedAt=startedAt;
	}

	return match;
};

const getStartOfDay=(date:Date):Date=>{
	const result=new Date(date);
	result.setUTCHours(0,0,0,0);
	return result;
};

const getNextDay=(date:Date):Date=>{
	const result=getStartOfDay(date);
	result.setUTCDate(result.getUTCDate()+1);
	return result;
};

const getOverallStats=async (
	filters:AnalyticsFilters
):Promise<OverallStatsResponse>=>{
	const [stats]=await Activity.aggregate<OverallStatsAggregation>([
		{$match:buildMatch(filters)},
		{
			$group:{
				_id:null,
				totalActivities:{$sum:1},
				totalDistanceMeters:{$sum:"$distanceMeters"},
				totalDurationSeconds:{$sum:"$durationSeconds"},
				averageDistanceMeters:{$avg:"$distanceMeters"},
				averageSpeed:{$avg:"$averageSpeed"},
				averagePace:{$avg:"$averagePace"}
			}
		},
		{$project:{_id:0}}
	]);

	return stats??{
		totalActivities:0,
		totalDistanceMeters:0,
		totalDurationSeconds:0,
		averageDistanceMeters:0,
		averageSpeed:null,
		averagePace:null
	};
};

const getWeeklyStats=async (
	filters:WeeklyAnalyticsFilters
):Promise<WeeklyStatsResponse>=>{
	const startDate=getStartOfDay(filters.weekStart);
	const endDate=getNextDay(filters.weekEnd);

	const match=buildMatch(filters);
	match.startedAt={
		$gte:startDate,
		$lt:endDate
	};

	const dailyResults=await Activity.aggregate<DailyStatsAggregation>([
		{$match:match},
		{
			$group:{
				_id:{
					$dateToString:{
						format:"%Y-%m-%d",
						date:"$startedAt",
						timezone:"UTC"
					}
				},
				totalActivities:{$sum:1},
				totalDistanceMeters:{$sum:"$distanceMeters"},
				totalDurationSeconds:{$sum:"$durationSeconds"}
			}
		},
		{$sort:{_id:1}}
	]);

	const dailyMap=new Map<string,DailyStatsAggregation>(
		dailyResults.map(item=>[item._id,item])
	);

	const dailyStats:DailyActivityStats[]=[];
	const currentDate=new Date(startDate);

	while(currentDate<endDate){
		const date=currentDate.toISOString().slice(0,10);
		const stats=dailyMap.get(date);

		dailyStats.push({
			date,
			totalActivities:stats?.totalActivities??0,
			totalDistanceMeters:stats?.totalDistanceMeters??0,
			totalDurationSeconds:stats?.totalDurationSeconds??0
		});

		currentDate.setUTCDate(currentDate.getUTCDate()+1);
	}

	return {
		weekStart:startDate.toISOString(),
		weekEnd:filters.weekEnd.toISOString(),
		totalActivities:dailyStats.reduce((sum,item)=>sum+item.totalActivities,0),
		totalDistanceMeters:dailyStats.reduce((sum,item)=>sum+item.totalDistanceMeters,0),
		totalDurationSeconds:dailyStats.reduce((sum,item)=>sum+item.totalDurationSeconds,0),
		dailyStats
	};
};

const getMonthlyStats=async (
	filters:MonthlyAnalyticsFilters
):Promise<MonthlyStatsResponse>=>{
	const startDate=new Date(Date.UTC(filters.year,0,1));
	const endDate=new Date(Date.UTC(filters.year+1,0,1));

	const match=buildMatch(filters);
	match.startedAt={
		$gte:startDate,
		$lt:endDate
	};

	const monthlyResults=await Activity.aggregate<MonthlyStatsAggregation>([
		{$match:match},
		{
			$group:{
				_id:{$month:{date:"$startedAt",timezone:"UTC"}},
				totalActivities:{$sum:1},
				totalDistanceMeters:{$sum:"$distanceMeters"},
				totalDurationSeconds:{$sum:"$durationSeconds"}
			}
		},
		{$sort:{_id:1}}
	]);

	const monthlyMap=new Map<number,MonthlyStatsAggregation>(
		monthlyResults.map(item=>[item._id,item])
	);

	const monthlyStats:MonthlyActivityStats[]=[];

	for(let month=1;month<=12;month++){
		const stats=monthlyMap.get(month);

		monthlyStats.push({
			month,
			totalActivities:stats?.totalActivities??0,
			totalDistanceMeters:stats?.totalDistanceMeters??0,
			totalDurationSeconds:stats?.totalDurationSeconds??0
		});
	}

	return {
		year:filters.year,
		monthlyStats
	};
};

const getRecord=async (
	filters:AnalyticsFilters,
	field:"distanceMeters"|"durationSeconds"|"averageSpeed"|"averagePace",
	sortOrder:1|-1
):Promise<ActivityRecord|null>=>{
	const match=buildMatch(filters);
	match[field]={$gt:0};

	const [record]=await Activity.aggregate<RecordAggregation>([
		{$match:match},
		{$sort:{[field]:sortOrder,startedAt:1}},
		{$limit:1},
		{
			$project:{
				_id:1,
				title:1,
				value:`$${field}`,
				achievedAt:"$startedAt"
			}
		}
	]);

	if(!record){
		return null;
	}

	return {
		activityId:record._id.toString(),
		title:record.title,
		value:record.value,
		achievedAt:record.achievedAt.toISOString()
	};
};

const getPersonalRecords=async (
	filters:AnalyticsFilters
):Promise<PersonalRecordsResponse>=>{
	const [
		longestDistance,
		longestDuration,
		fastestSpeed,
		fastestPace
	]=await Promise.all([
		getRecord(filters,"distanceMeters",-1),
		getRecord(filters,"durationSeconds",-1),
		getRecord(filters,"averageSpeed",-1),
		getRecord(filters,"averagePace",1)
	]);

	return {
		longestDistance,
		longestDuration,
		fastestSpeed,
		fastestPace
	};
};

const analyticsRepository={
	getOverallStats,
	getWeeklyStats,
	getMonthlyStats,
	getPersonalRecords
};

export default analyticsRepository;