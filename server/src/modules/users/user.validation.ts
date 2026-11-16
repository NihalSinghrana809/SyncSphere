import {PROFILE_UPDATABLE_FIELDS} from "../../constants/index.js";
import type {ProfileUpdateParseResult} from "./user.types.js";

export function parseProfileUpdate(body:unknown):ProfileUpdateParseResult{
	const payload=body as Record<string,unknown>;
	const updates:Record<string,unknown>={};
	for(const field of PROFILE_UPDATABLE_FIELDS){
		if(payload[field]!==undefined){
			updates[field]=payload[field];
		}
	}
	let username:string|undefined;
	if(payload.username!==undefined){
		if(typeof payload.username!=="string"||!payload.username.trim()){
			return {
				ok: false,
				message: "Invalid username"
			};
		}
		username=payload.username.trim().toLowerCase();
	}
	if(Object.keys(updates).length===0&&username===undefined){
		return {
			ok: false,
			message: "No valid fields provided"
		};
	}
	return username!==undefined
		? {ok:true,updates,username}
		: {ok:true,updates};
}

export function parseUsernameParam(value:unknown):string|null{
	const username=String(value??"").trim();
	return username?username:null;
}