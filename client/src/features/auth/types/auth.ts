export interface AuthUserPayload{
	id:string;
	email:string;
	username?:string;
}

export interface LoginResponse{
	message:string;
	token:string;
	user:AuthUserPayload;
}

export interface RegisterResponse{
	message:string;
	token:string;
	user:AuthUserPayload;
}

export interface CurrentUserResponse{
	user:AuthUserPayload;
}
