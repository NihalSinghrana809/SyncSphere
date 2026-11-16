import {ApiError} from "./client";
import type {ApiResponse} from "../../types/api";

export const authenticatedOptions=(
	token:string,
	method="GET",
	body?:unknown,
):RequestInit=>({
	method,
	headers:{
		Authorization:`Bearer ${token}`,
	},
	...(body===undefined?{}:{body:JSON.stringify(body)}),
});

export const requireData=<T>(response:ApiResponse<T>):T=>{
	if(!response.success||response.data===undefined){
		throw new ApiError(500,response.message||"Unable to load profile.");
	}
	return response.data;
};
