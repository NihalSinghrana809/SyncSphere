import {apiRequest} from "../../../services/api/client";
import {authenticatedOptions,requireData} from "../../../services/api/interceptors";
import type {ApiResponse} from "../../../types/api";
import type {MyProfile,PublicProfile,UpdateProfileInput} from "../types/profile";

export const getMyProfile=async(token:string):Promise<MyProfile>=>{
	const response=await apiRequest<ApiResponse<MyProfile>>(
		"/api/user/me",
		authenticatedOptions(token),
	);
	return requireData(response);
};

export const updateMyProfile=async(
	token:string,
	profile:UpdateProfileInput,
):Promise<MyProfile>=>{
	const payload={
		...profile,
		...(profile.username===undefined
			?{}
			:{username:profile.username.trim().toLowerCase()}),
	};
	const response=await apiRequest<ApiResponse<MyProfile>>(
		"/api/user/me",
		authenticatedOptions(token,"PATCH",payload),
	);
	return requireData(response);
};

export const getUserProfile=async(username:string):Promise<PublicProfile>=>{
	const response=await apiRequest<ApiResponse<PublicProfile>>(
		`/api/user/${encodeURIComponent(username)}`,
	);
	return requireData(response);
};
