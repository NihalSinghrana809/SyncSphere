export const ProfileLoadingState=()=>(
	<div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]" aria-label="Loading profile">
		<div className="surface-panel animate-pulse rounded-xl p-8">
			<div className="h-16 w-16 rounded-2xl bg-slate-200"/>
			<div className="mt-5 h-6 w-40 rounded bg-slate-200"/>
			<div className="mt-3 h-4 w-28 rounded bg-slate-200"/>
		</div>
		<div className="surface-panel animate-pulse rounded-xl p-8">
			<div className="h-6 w-44 rounded bg-slate-200"/>
			<div className="mt-6 grid gap-5 sm:grid-cols-2">
				<div className="h-12 rounded-lg bg-slate-200"/>
				<div className="h-12 rounded-lg bg-slate-200"/>
				<div className="h-24 rounded-lg bg-slate-200 sm:col-span-2"/>
			</div>
		</div>
	</div>
);
