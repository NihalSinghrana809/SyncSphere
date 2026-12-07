import {z} from "zod";
import {ACTIVITY_TYPES,ACTIVITY_VISIBILITY} from "./activity.constants.js";

export const createActivitySchema=z.object({
	type: z.enum(ACTIVITY_TYPES),
	title: z.string().trim().min(1,"Activity title is required").max(100,"Title cannot exceed 100 characters"),
	description: z.string().trim().max(500,"Description cannot exceed 500 characters").optional(),
	distanceMeters: z.number().min(0,"Distance cannot be negative"),
	durationSeconds: z.number().positive("Duration must be greater than 0"),
	startedAt: z.coerce.date(),
	completedAt: z.coerce.date().optional(),
	calories: z.number().min(0,"Calories cannot be negative").optional(),
	visibility: z.enum(ACTIVITY_VISIBILITY).default("private")
}).refine(
	data=>!data.completedAt||data.completedAt>=data.startedAt,
	{
		message:"Completion time must be after or equal to start time",
		path:["completedAt"]
	}
);

export const updateActivitySchema=z.object({
	type: z.enum(ACTIVITY_TYPES).optional(),
	title: z.string().trim().min(1,"Activity title is required").max(100,"Title cannot exceed 100 characters").optional(),
	description: z.string().trim().max(500,"Description cannot exceed 500 characters").optional(),
	distanceMeters: z.number().min(0,"Distance cannot be negative").optional(),
	durationSeconds: z.number().positive("Duration must be greater than 0").optional(),
	startedAt: z.coerce.date().optional(),
	completedAt: z.coerce.date().optional(),
	calories: z.number().min(0,"Calories cannot be negative").optional(),
	visibility: z.enum(ACTIVITY_VISIBILITY).optional()
}).partial().refine(
	data=>Object.keys(data).length>0,
	{
		message:"At least one field is required to update an activity"
	}
);

export const activityPaginationSchema=z.object({
	limit: z.coerce.number().int().min(1).max(50).default(5),
	cursor: z.string().optional()
});

export type ActivityPaginationInput=z.infer<typeof activityPaginationSchema>;
export type CreateActivityInput=z.infer<typeof createActivitySchema>;
export type UpdateActivityInput=z.infer<typeof updateActivitySchema>;