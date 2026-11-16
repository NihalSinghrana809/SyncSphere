import {Link} from "react-router-dom";

interface ProfileDashboardHeaderProps{
	username?:string;
}

export const ProfileDashboardHeader=({username}:ProfileDashboardHeaderProps)=>(
	<header className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
		<div>
			<p className="font-inter text-xs font-medium text-slate-500">Account settings</p>
			<h1 className="mt-2 font-montserrat text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">Your profile</h1>
			<p className="mt-2 text-sm text-slate-600">Manage the details shown on your SyncSphere profile.</p>
		</div>
		{username&&(
			<Link
				to={`/u/${encodeURIComponent(username)}`}
				className="w-fit rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-500 hover:text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500"
			>
				View public profile
			</Link>
		)}
	</header>
);
