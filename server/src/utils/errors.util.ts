export class HttpError extends Error{
	readonly statusCode: number;

	constructor(statusCode:number,message:string){
		super(message);
		this.name="HttpError";
		this.statusCode=statusCode;
	}
}

export function getErrorMessage(error:unknown){
	if(error instanceof Error){
		return error.message;
	}
	return String(error);
}
