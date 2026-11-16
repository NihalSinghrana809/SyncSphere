export type ProfileUpdateFields=Record<string,unknown>;

export interface ParsedProfileUpdate{
	updates: ProfileUpdateFields;
	username?: string;
}

export type ProfileUpdateParseResult=
	| ({ok:true} & ParsedProfileUpdate)
	| {ok:false;message:string};
