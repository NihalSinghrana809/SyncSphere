import type {Types} from "mongoose";
import type {IUser} from "./user.model.js";
import {User} from "./user.model.js";
import Profile from "./profile.model.js";

type CreateUserData=Pick<IUser,"email"|"username"> & {
	password: string;
};

export const userRepository={
	findByEmailOrUsername(email:string,username:string){
		return User.findOne({
			$or:[{email},{username}],
		});
	},

	findByEmailWithPassword(email:string){
		return User.findOne({email}).select("+password");
	},

	createUser(data:CreateUserData){
		return User.create(data);
	},

	findById(userId:string){
		return User.findById(userId).select("_id username");
	},

	findByUsername(username:string){
		return User.findOne({username}).select("_id username");
	},

	updateUsername(userId:string,username:string){
		return User.findByIdAndUpdate(
			userId,
			{$set:{username}},
			{returnDocument:"after",runValidators:true},
		).select("_id username");
	},

	profileExists(userId:Types.ObjectId|string){
		return Profile.exists({userId});
	},

	findProfileLean(userId:Types.ObjectId|string){
		return Profile.findOne({userId}).lean();
	},

	findProfileSummaryLean(userId:Types.ObjectId|string){
		return Profile.findOne({userId})
			.select("name bio avatar location dateOfBirth")
			.lean();
	},

	updateProfile(userId:Types.ObjectId|string,updates:Record<string,unknown>){
		return Profile.findOneAndUpdate(
			{userId},
			{$set:updates},
			{returnDocument:"after",runValidators:true},
		);
	},

	upsertProfile(userId:Types.ObjectId|string,username:string){
		return Profile.findOneAndUpdate(
			{userId},
			{
				$setOnInsert:{
					userId,
					name: username,
					username,
					location: "",
				},
			},
			{upsert:true,setDefaultsOnInsert:true},
		);
	},
};
