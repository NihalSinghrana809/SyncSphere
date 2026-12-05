import type {Types,HydratedDocument} from "mongoose";
import Activity from "./activity.model.js";
import type {IActivity} from "./activity.types.js";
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

const activityRepository={
	create,
	findById,
	findAllByUserId,
	updateById,
	deleteById
};

export default activityRepository;