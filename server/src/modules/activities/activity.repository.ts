import type {QueryFilter,Types,HydratedDocument} from "mongoose";
import Activity from "./activity.model.js";
import type {ActivityCursor,IActivity} from "./activity.types.js";
import type {CreateActivityInput,UpdateActivityInput} from "./activity.validation.js";

const create=async(
	data:CreateActivityInput,
	userId:Types.ObjectId
):Promise<HydratedDocument<IActivity>>=>{
	const {description,completedAt,calories,...activityData}=data;
	return Activity.create({
		...activityData,
		...(description!==undefined?{description}:{}),
		...(completedAt!==undefined?{completedAt}:{}),
		...(calories!==undefined?{calories}:{}),
		userId
	});
};

const findById=async(
	id:string,
	userId:Types.ObjectId
):Promise<HydratedDocument<IActivity>|null>=>{
	return Activity.findOne({_id:id,userId});
};

const findAllByUserId=async(
	userId:Types.ObjectId
):Promise<HydratedDocument<IActivity>[]>=>{
	return Activity.find({userId}).sort({startedAt:-1});
};

const updateById=async(
	id:string,
	userId:Types.ObjectId,
	data:UpdateActivityInput
):Promise<HydratedDocument<IActivity>|null>=>{
	return Activity.findOneAndUpdate(
		{_id:id,userId},
		data,
		{
			new:true,
			runValidators:true
		}
	);
};

const deleteById=async(
	id:string,
	userId:Types.ObjectId
):Promise<HydratedDocument<IActivity>|null>=>{
	return Activity.findOneAndDelete({_id:id,userId});
};

const findPaginatedByUserId=async(
	userId:Types.ObjectId,
	limit:number,
	cursor?:ActivityCursor
):Promise<HydratedDocument<IActivity>[]>=>{
	const filter:QueryFilter<IActivity>={userId};
	if(cursor){
		filter.$or=[
			{startedAt:{$lt:cursor.startedAt}},
			{
				startedAt:cursor.startedAt,
				_id:{$lt:cursor.id}
			}
		];
	}
	return Activity.find(filter)
		.sort({startedAt:-1,_id:-1})
		.limit(limit+1);
};

const activityRepository={
	create,
	findById,
	findAllByUserId,
	updateById,
	deleteById,
	findPaginatedByUserId
};

export default activityRepository;