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
		{Icon&&<Icon className="mx-auto h-10 w-10 text-slate-500"/>}
		<h2 className="mt-4 text-xl font-bold text-slate-900">{title}</h2>
		<p className="mt-2 text-sm text-slate-600">{description}</p>
		<button
			type="button"
			onClick={onRetry}
			className="mt-5 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500"
		>
			Retry
		</button>
	</section>
);
