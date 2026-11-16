import type {Types} from "mongoose";
import {HttpError} from "../../utils/errors.util.js";
import {userRepository} from "./user.repository.js";
import type {ProfileUpdateFields} from "./user.types.js";

export async function ensureProfile(
	userId:Types.ObjectId|string,
	username:string,
):Promise<void>{
	await userRepository.upsertProfile(userId,username);
}

export async function getMyProfile(userId:string){
	const user=await userRepository.findById(userId);
	if(!user){
		throw new HttpError(404,"User not found");
	}
	const profile=await userRepository.findProfileLean(userId);
	if(!profile){
		throw new HttpError(404,"Profile not found");
	}
	return {
		...profile,
		username: user.username
	};
}

export async function updateMyProfile(
	userId:string,
	updates:ProfileUpdateFields,
	username:string|undefined,
){
	const profileExists=await userRepository.profileExists(userId);
	if(!profileExists){
		throw new HttpError(404,"Profile not found");
	}
	const user=username!==undefined
		? await userRepository.updateUsername(userId,username)
		: await userRepository.findById(userId);
	if(username!==undefined&&!user){
		throw new HttpError(404,"User not found");
	}
	if(Object.keys(updates).length>0){
		await userRepository.updateProfile(userId,updates);
	}
	const profile=await userRepository.findProfileLean(userId);
	return {
		username: user?.username,
		...(profile??{})
	};
}

export async function getUserProfile(username:string){
	const user=await userRepository.findByUsername(username.toLowerCase());
	if(!user){
		throw new HttpError(404,"User not found");
	}
	const profile=await userRepository.findProfileSummaryLean(user._id);
	if(!profile){
		throw new HttpError(404,"Profile not found");
	}
	return {
		...profile,
		username: user.username
	};
}
