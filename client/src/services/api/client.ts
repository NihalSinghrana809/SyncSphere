const API_BASE_URL=import.meta.env.VITE_API_URL??"";

export class ApiError extends Error{
	readonly status:number;

	constructor(status:number,message:string){
		super(message);
		this.name="ApiError";
		this.status=status;
	}
}

export async function apiRequest<T>(
	path:string,
	options:RequestInit={},
):Promise<T>{
	const response=await fetch(`${API_BASE_URL}${path}`, {
		...options,
		headers:{
			"Content-Type":"application/json",
			...(options.headers||{}),
		},
	});

	const payload=await response.json().catch(()=>null);

	if(!response.ok){
		throw new ApiError(
			response.status,
			payload?.message||"Something went wrong. Please try again.",
		);
	}

	return payload as T;
}
