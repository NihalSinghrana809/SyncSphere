import {CalendarDays,MapPin,UserCircle2} from "lucide-react";
import {Link} from "react-router-dom";
import type {PublicProfile as PublicProfileData} from "../../types/profile";

interface PublicProfileCardProps{
	profile:PublicProfileData;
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

export const PublicProfileCard=({profile}:PublicProfileCardProps)=>(
	<main className="mx-auto w-full max-w-4xl grow px-4 py-8 sm:px-8 sm:py-12">
		<Link
			to="/profile"
			className="mb-6 inline-flex rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-500 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500"
		>
			Back
		</Link>
		<article className="surface-panel rounded-xl p-8">
			<div className="flex flex-col gap-5 sm:flex-row sm:items-center">
				<div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-600">
					{profile.avatar
						?<img src={profile.avatar} alt="" className="h-full w-full object-cover"/>
						:<UserCircle2 className="h-11 w-11"/>
					}
				</div>
				<div className="min-w-0">
					<h1 className="break-words font-montserrat text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{profile.name}</h1>
					<p className="mt-2 break-all text-sm text-slate-600">@{profile.username}</p>
				</div>
			</div>
			<p className="mt-8 whitespace-pre-wrap break-words text-sm leading-7 text-slate-800">{profile.bio||"No bio added."}</p>
			<dl className="mt-8 grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-2">
				<div>
					<dt className="text-xs font-medium text-slate-500">Location</dt>
					<dd className="mt-2 flex items-center gap-2 break-words text-sm text-slate-800">
						{profile.location&&<MapPin className="h-4 w-4 shrink-0 text-slate-500"/>}
						{profile.location||"Not specified"}
					</dd>
				</div>
				<div>
					<dt className="text-xs font-medium text-slate-500">Date of birth</dt>
					<dd className="mt-2 flex items-center gap-2 text-sm text-slate-800">
						{profile.dateOfBirth&&<CalendarDays className="h-4 w-4 shrink-0 text-slate-500"/>}
						{formatDate(profile.dateOfBirth)||"Not specified"}
					</dd>
				</div>
			</dl>
		</article>
	</main>
);
