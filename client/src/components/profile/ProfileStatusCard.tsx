import type {LucideIcon} from "lucide-react";

interface ProfileStatusCardProps{
	title:string;
	description:string;
	onRetry:()=>void;
	icon?:LucideIcon;
	alert?:boolean;
}

export const ProfileStatusCard=({
	title,
	description,
	onRetry,
	icon:Icon,
	alert=false,
}:ProfileStatusCardProps)=>(
	<section
		className="surface-panel w-full rounded-xl p-8 text-center"
		role={alert?"alert":"status"}
		aria-live={alert?"assertive":"polite"}
	>
		{Icon&&<Icon className="mx-auto h-10 w-10 text-[#b2c5ff]"/>}
		<h2 className="mt-4 text-xl font-bold text-white">{title}</h2>
		<p className="mt-2 text-sm text-[#8d90a0]">{description}</p>
		<button
			type="button"
			onClick={onRetry}
			className="mt-5 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500"
		>
			Retry
		</button>
	</section>
);
