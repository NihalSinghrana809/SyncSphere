import {CalendarDays,Clock3,UserCircle2} from "lucide-react";
import type {UserProfile} from "../../types/UserProfile";

interface AthleteIdentityUser extends UserProfile{
	createdAt?:string;
	updatedAt?:string;
}

interface AthleteIdentityProps{
	user:AthleteIdentityUser;
}

const formatDate=(value?:string):string=>{
	if(!value) return "Unavailable";
	const date=new Date(value);
	return Number.isNaN(date.getTime())?"Unavailable":date.toLocaleDateString();
};

export const AthleteIdentity=({user}:AthleteIdentityProps)=>(
	<div>
		<div className="flex min-w-0 items-center gap-4">
			<div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-slate-800 text-white">
				{user.avatarUrl
					?<img src={user.avatarUrl} alt={`${user.name}'s profile`} className="h-full w-full object-cover"/>
					:<UserCircle2 className="h-8 w-8"/>
				}
			</div>
			<div className="min-w-0">
				<p className="text-xs font-medium text-slate-400">Athlete profile</p>
				<h2 className="mt-1 wrap-break-word text-2xl font-bold text-white">{user.name}</h2>
				<p className="mt-1 break-all text-sm text-[#b2c5ff]">@{user.username}</p>
			</div>
		</div>
		<div className="mt-5 grid gap-3 sm:grid-cols-2">
			<div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
				<CalendarDays className="h-4 w-4 shrink-0 text-slate-400"/>
				<div className="min-w-0">
					<p className="text-xs text-slate-500">Date of birth</p>
					<p className="mt-1 text-sm text-slate-200">{formatDate(user.dateOfBirth)}</p>
				</div>
			</div>
			<div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
				<Clock3 className="h-4 w-4 shrink-0 text-slate-400"/>
				<div className="min-w-0">
					<p className="text-xs text-slate-500">Account created</p>
					<p className="mt-1 text-sm text-slate-200">{formatDate(user.createdAt)}</p>
				</div>
			</div>
			<div className="flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3">
				<Clock3 className="h-4 w-4 shrink-0 text-slate-400"/>
				<div className="min-w-0">
					<p className="text-xs text-slate-500">Last updated</p>
					<p className="mt-1 text-sm text-slate-200">{formatDate(user.updatedAt)}</p>
				</div>
			</div>
		</div>
	</div>
);
