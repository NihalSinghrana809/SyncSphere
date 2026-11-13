import {LogOut} from "lucide-react";
import {Link} from "react-router-dom";

interface DashboardHeaderProps{
	name:string;
	onLogout:()=>void;
	onReturnToLogin:()=>void;
}

export const DashboardHeader=({
	name,
	onLogout,
	onReturnToLogin,
}:DashboardHeaderProps)=>(
	<header className="flex flex-col gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center sm:justify-between">
		<div>
			<p className="font-inter text-xs font-medium text-slate-400">Athlete dashboard</p>
			<h1 className="mt-2 font-montserrat text-3xl font-semibold tracking-tight text-white sm:text-4xl">
				Welcome back, {name}
			</h1>
		</div>
		<div className="flex flex-wrap items-center gap-3">
			<Link
				to="/profile"
				className="rounded-lg border border-slate-800 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500"
			>
				Profile
			</Link>
			<button
				type="button"
				onClick={onReturnToLogin}
				className="rounded-lg border border-slate-800 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500"
			>
				Back to Login
			</button>
			<button
				type="button"
				onClick={onLogout}
				className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500"
			>
				<LogOut className="h-3.5 w-3.5"/>
				Logout
			</button>
		</div>
	</header>
);
