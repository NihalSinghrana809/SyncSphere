import {CheckCircle2} from "lucide-react";

interface ToastProps{
	message:string;
}

export const Toast=({message}:ToastProps)=>(
	<div className="fixed top-20 right-6 z-50 flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-900 shadow-lg animate-fade-in">
		<CheckCircle2 className="w-4 h-4 text-emerald-400"/>
		<span>{message}</span>
	</div>
);
