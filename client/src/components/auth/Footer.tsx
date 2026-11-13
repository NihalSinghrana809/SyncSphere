import React from "react";

export const Footer:React.FC=()=>{
	return (
		<footer className="mt-auto w-full border-t border-slate-800 bg-[#0B0F17]">
			<div className="flex flex-col md:flex-row justify-between items-center w-full px-4 sm:px-8 lg:px-16 py-6 gap-4 max-w-360 mx-auto">
				<div className="font-montserrat text-lg sm:text-xl font-bold tracking-tight text-white">
					Syncsphere
				</div>
				<div className="font-inter text-xs sm:text-sm text-slate-500 text-center">
					©{new Date().getFullYear()}Syncsphere All rights reserved.
				</div>
				<div className="flex items-center gap-6">
					<button className="font-inter text-xs sm:text-sm text-slate-400 hover:text-white transition-colors hover:underline cursor-pointer">
						Privacy Policy
					</button>
					<button className="font-inter text-xs sm:text-sm text-slate-400 hover:text-white transition-colors hover:underline cursor-pointer">
						Terms of Service
					</button>
				</div>
			</div>
		</footer>
	);
};
