import React from "react";
import {Menu, Activity} from "lucide-react";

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
		<header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
			<nav className="flex justify-between items-center w-full px-4 sm:px-8 lg:px-16 py-3.5 max-w-360 mx-auto">
				<button
					type="button"
					onClick={()=>setCurrentView("login")}
					className="flex items-center gap-2.5 group text-left focus:outline-none cursor-pointer"
				>
					<div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 p-2 shadow-sm">
						<Activity className="w-full h-full text-white stroke-[2.5]"/>
					</div>
					<span className="font-montserrat text-xl sm:text-2xl font-extrabold tracking-tight">
						<span className="text-slate-900">Sync</span>
						<span className="text-blue-600">Sphere</span>
					</span>
				</button>

				<div className="hidden sm:flex items-center gap-2">
					{navigation.map(({label,view})=>(
						<button
							key={view}
							type="button"
							onClick={()=>setCurrentView(view)}
							aria-current={currentView===view?"page":undefined}
							className={`font-inter text-sm font-semibold transition-colors px-4 py-2 rounded-lg hover:bg-slate-100 cursor-pointer ${
								currentView===view
									? "bg-slate-100 text-slate-900"
									: "text-slate-600 hover:text-slate-900"
							}`}
						>
							{label}
						</button>
					))}
				</div>

				<div className="flex sm:hidden items-center gap-2">
					{navigation.map(({label,view})=>(
						<button
							key={view}
							type="button"
							onClick={()=>setCurrentView(view)}
							className={`px-3 py-1.5 text-xs font-semibold rounded-full cursor-pointer ${
								currentView===view
									? "bg-slate-100 text-slate-900"
									: "bg-white text-slate-600"
							}`}
						>
							{label}
						</button>
					))}
					<button
						type="button"
						onClick={()=>setCurrentView("login")}
						className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus:outline-none cursor-pointer"
						aria-label="Toggle navigation menu"
					>
						<Menu className="w-5 h-5" />
					</button>
				</div>
			</nav>
		</header>
	);
};
