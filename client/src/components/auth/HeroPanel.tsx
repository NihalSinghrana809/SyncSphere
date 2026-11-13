import type {LucideIcon} from "lucide-react";

interface AuthHeroPanelProps {
	badgeLabel:string;
	title:string;
	subtitle:string;
	imageUrl:string;
	icon?:LucideIcon;
}

export const AuthHeroPanel:React.FC<AuthHeroPanelProps>=({
	badgeLabel,
	title,
	subtitle,
	imageUrl,
	icon:Icon,
})=>{
	return (
		<section className="relative flex min-h-105px w-full flex-col justify-end overflow-hidden bg-slate-950 p-6 lg:w-1/2 sm:p-10 lg:p-16">
			<img
				alt="Athlete training"
				className="absolute inset-0 h-full w-full object-cover object-center brightness-50"
				src={imageUrl}
			/>
			<div className="absolute inset-0 bg-slate-950/40"/>

			<div className="relative z-10 max-w-xl">
				<div className="mb-6 inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-slate-300">
					{Icon&&<Icon className="w-3.5 h-3.5"/>}
					{badgeLabel}
				</div>

				<h1 className="mb-4 font-montserrat text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
					{title}
				</h1>

				<p className="max-w-lg font-inter text-base leading-relaxed text-slate-300 sm:text-lg">
					{subtitle}
				</p>
			</div>
		</section>
	);
};
