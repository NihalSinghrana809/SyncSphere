export const formatProfileDate=(value?:string|null):string=>{
	if(!value) return "";
	const timestamp=Date.parse(value);
	if(Number.isNaN(timestamp)) return "";
	const date=new Date(timestamp).toISOString().slice(0,10);
	return new Date(`${date}T00:00:00`).toLocaleDateString(undefined,{
		year:"numeric",
		month:"long",
		day:"numeric",
	});
};
