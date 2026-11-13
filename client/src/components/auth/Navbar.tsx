import React from "react";
import {Menu, Activity, ArrowRight} from "lucide-react";

interface NavbarProps {
	currentView: "login"|"signup"|"dashboard"|"profile";
	isAuthenticated:boolean;
	setCurrentView: (view:"login"|"signup"|"dashboard"|"profile")=>void;
}

export const Navbar:React.FC<NavbarProps>=({
	currentView,
	isAuthenticated,
	setCurrentView,
})=>{
	const navigation=isAuthenticated
		? [
			{label:"Dashboard",view:"dashboard" as const},
			{label:"Profile",view:"profile" as const},
		]
		: [
			{label:"Login",view:"login" as const},
			{label:"Sign Up",view:"signup" as const},
		];

	return (
		<header className="sticky top-0 z-50 border-b border-slate-800 bg-[#0B0F17]">
			<nav className="flex justify-between items-center w-full px-4 sm:px-8 lg:px-16 py-3.5 max-w-360 mx-auto">
				<button
					type="button"
					onClick={()=>setCurrentView("login")}
					className="flex items-center gap-2 group text-left focus:outline-none cursor-pointer"
				>
					<div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 p-1.5">
						<Activity className="w-full h-full text-slate-100 stroke-[2.5]"/>
					</div>
					<span className="font-montserrat text-xl sm:text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-slate-300">
						Syncsphere
					</span>
				</button>

				<div className="hidden sm:flex items-center gap-2">
					{navigation.map(({label,view})=>(
						<button
							key={view}
							type="button"
							onClick={()=>setCurrentView(view)}
							aria-current={currentView===view?"page":undefined}
							className={`font-inter text-sm font-semibold transition-colors px-4 py-2 rounded-lg hover:bg-slate-900 cursor-pointer ${
								currentView===view
									? "bg-slate-900 text-white"
									: "text-slate-400 hover:text-white"
							}`}
						>
							{label}
						</button>
					))}
					{!isAuthenticated&&(
						<button
							type="button"
							onClick={()=>setCurrentView("signup")}
							className="flex items-center gap-1.5 rounded-lg bg-white px-5 py-2 font-inter text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-200 cursor-pointer"
						>
							<span>Sign Up</span>
							<ArrowRight className="w-3.5 h-3.5" />
						</button>
					)}
				</div>

				<div className="flex sm:hidden items-center gap-2">
					{navigation.map(({label,view})=>(
						<button
							key={view}
							type="button"
							onClick={()=>setCurrentView(view)}
							className={`px-3 py-1.5 text-xs font-semibold rounded-full cursor-pointer ${
								currentView===view
									? "bg-slate-800 text-white"
									: "bg-slate-900 text-slate-300"
							}`}
						>
							{label}
						</button>
					))}
					<button
						type="button"
						onClick={()=>setCurrentView("login")}
						className="rounded-lg p-2 text-slate-400 hover:bg-slate-900 hover:text-white focus:outline-none cursor-pointer"
						aria-label="Toggle navigation menu"
					>
						<Menu className="w-5 h-5" />
					</button>
				</div>
			</nav>
		</header>
	);
};
