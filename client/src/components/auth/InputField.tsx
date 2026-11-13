import type {ChangeEvent, ReactNode} from "react";
import type {LucideIcon} from "lucide-react";

interface AuthInputFieldProps {
	id:string;
	label:string;
	value:string;
	placeholder:string;
	type?:"text"|"email"|"password";
	icon:LucideIcon;
	onChange:(event:ChangeEvent<HTMLInputElement>)=>void;
	trailing?:ReactNode;
	required?:boolean;
}

export const AuthInputField:React.FC<AuthInputFieldProps>=({
	id,
	label,
	value,
	placeholder,
	type="text",
	icon:Icon,
	onChange,
	trailing,
	required=true,
})=>{
	return (
		<div className="space-y-1.5">
			<label
				className="font-inter text-xs font-semibold text-slate-400 block"
				htmlFor={id}
			>
				{label}
			</label>

			<div className="relative flex items-center rounded-lg border border-slate-800 bg-slate-950/60 focus-within:border-slate-500">
				<Icon className="w-5 h-5 absolute left-3.5 text-slate-500"/>
				<input
					id={id}
					type={type}
					value={value}
					onChange={onChange}
					placeholder={placeholder}
					required={required}
					className="w-full bg-transparent border-none py-3 pl-11 pr-11 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-0 font-inter"
				/>
				{trailing&&<div className="absolute right-3">{trailing}</div>}
			</div>
		</div>
	);
};
