import {CalendarDays,MapPin,UserCircle2} from "lucide-react";
import type {MyProfile} from "../../types/profile";

interface ProfileSummaryProps{
	profile:MyProfile;
}

const formatDate=(value?:string|null):string=>{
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

export const ProfileSummary=({profile}:ProfileSummaryProps)=>(
	<aside className="surface-panel h-fit rounded-xl p-8">
		<div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-600">
			{profile.avatar
				?<img src={profile.avatar} alt="" className="h-full w-full object-cover"/>
				:<UserCircle2 className="h-9 w-9"/>
			}
		</div>
		<h2 className="mt-5 text-xl font-semibold text-slate-900">{profile.name}</h2>
		<p className="mt-1 break-all text-sm text-slate-600">@{profile.username}</p>
		{profile.location&&(
			<p className="mt-5 flex items-center gap-2 text-sm text-slate-700">
				<MapPin className="h-4 w-4 shrink-0 text-slate-500"/>
				{profile.location}
			</p>
		)}
		{profile.dateOfBirth&&(
			<p className="mt-3 flex items-center gap-2 text-sm text-slate-700">
				<CalendarDays className="h-4 w-4 shrink-0 text-slate-500"/>
				{formatDate(profile.dateOfBirth)}
			</p>
		)}
	</aside>
);
