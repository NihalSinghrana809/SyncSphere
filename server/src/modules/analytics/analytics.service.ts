import analyticsRepository from "./analytics.repository.js";
import type {
	AnalyticsFilters,
	WeeklyAnalyticsFilters,
	MonthlyAnalyticsFilters,
	OverallStatsResponse,
	WeeklyStatsResponse,
	MonthlyStatsResponse,
	PersonalRecordsResponse
} from "./analytics.types.js";
import type {
	OverallStatsQuery,
	WeeklyStatsQuery,
	MonthlyStatsQuery,
	PersonalRecordsQuery
} from "./analytics.validations.js";

const buildAnalyticsFilters=(
	userId:string,
	query:{
		type?:AnalyticsFilters["type"] | undefined;
		startDate?:string | undefined;
		endDate?:string | undefined;
	}
):AnalyticsFilters=>{
	return {
		userId,
		type:query.type,
		startDate:query.startDate?new Date(query.startDate):undefined,
		endDate:query.endDate?new Date(query.endDate):undefined
	};
};

const getOverallStats=async (
	userId:string,
	query:OverallStatsQuery
):Promise<OverallStatsResponse>=>{
	const filters=buildAnalyticsFilters(userId,query);

	return analyticsRepository.getOverallStats(filters);
};

const getWeeklyStats=async (
	userId:string,
	query:WeeklyStatsQuery
):Promise<WeeklyStatsResponse>=>{
	const filters:WeeklyAnalyticsFilters={
		userId,
		type:query.type,
		weekStart:new Date(query.weekStart),
		weekEnd:new Date(query.weekEnd)
	};

	return analyticsRepository.getWeeklyStats(filters);
};

const getMonthlyStats=async (
	userId:string,
	query:MonthlyStatsQuery
):Promise<MonthlyStatsResponse>=>{
	const filters:MonthlyAnalyticsFilters={
		userId,
		type:query.type,
		year:query.year
	};

	return analyticsRepository.getMonthlyStats(filters);
};

const getPersonalRecords=async (
	userId:string,
	query:PersonalRecordsQuery
):Promise<PersonalRecordsResponse>=>{
	const filters:AnalyticsFilters={
		userId,
		type:query.type
	};

	return analyticsRepository.getPersonalRecords(filters);
};

const analyticsService={
	getOverallStats,
	getWeeklyStats,
	getMonthlyStats,
	getPersonalRecords
};

export default analyticsService;