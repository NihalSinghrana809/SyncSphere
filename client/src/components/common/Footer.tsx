import React from "react";
import {Activity} from "lucide-react";

export const Footer:React.FC=()=>{
	return (
		<footer className="mt-auto w-full border-t border-slate-200 bg-white">
			<div className="flex flex-col md:flex-row justify-between items-center w-full px-4 sm:px-8 lg:px-16 py-6 gap-4 max-w-360 mx-auto">
				<div className="flex items-center gap-2.5">
					<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 p-1.5">
						<Activity className="h-full w-full text-white stroke-[2.5]"/>
					</div>
					<div className="font-montserrat text-lg sm:text-xl font-extrabold tracking-tight">
						<span className="text-slate-900">Sync</span>
						<span className="text-blue-600">Sphere</span>
					</div>
				</div>
				<div className="font-inter text-xs sm:text-sm text-slate-500 text-center">
					©{new Date().getFullYear()} SyncSphere. All rights reserved.
				</div>
				<div className="flex items-center gap-6">
					<button className="font-inter text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors hover:underline cursor-pointer">
						Privacy Policy
					</button>
					<button className="font-inter text-xs sm:text-sm text-slate-600 hover:text-slate-900 transition-colors hover:underline cursor-pointer">
						Terms of Service
					</button>
				</div>
			</div>
		</footer>
	);
};
