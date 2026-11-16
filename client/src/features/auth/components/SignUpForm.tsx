import {ArrowRight,Check,Eye,EyeOff,Lock,Mail,User} from "lucide-react";
import {useState} from "react";
import type {FormEvent} from "react";
import {AuthInputField} from "../../../components/ui/InputField";

interface SignUpFormProps{
	name:string;
	email:string;
	password:string;
	agreeTerms:boolean;
	error:string;
	isSubmitting:boolean;
	onNameChange:(value:string)=>void;
	onEmailChange:(value:string)=>void;
	onPasswordChange:(value:string)=>void;
	onAgreeTermsChange:(value:boolean)=>void;
	onSubmit:(event:FormEvent<HTMLFormElement>)=>void;
	onNavigateToLogin:()=>void;
	openLegalModal?:(type:"privacy"|"terms")=>void;
}

export const SignUpForm=({
	name,
	email,
	password,
	agreeTerms,
	error,
	isSubmitting,
	onNameChange,
	onEmailChange,
	onPasswordChange,
	onAgreeTermsChange,
	onSubmit,
	onNavigateToLogin,
	openLegalModal,
}:SignUpFormProps)=>{
	const [showPassword,setShowPassword]=useState(false);
	const toggleTerms=()=>onAgreeTermsChange(!agreeTerms);

	return (
		<section className="relative flex w-full items-center justify-center bg-white p-4 sm:p-8 lg:w-1/2 lg:p-16">
			<div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
				<div className="mb-6">
					<h2 className="mb-2 font-montserrat text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
						Create Your Account
					</h2>
				</div>
				{error&&(
					<div role="alert" className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-700">
						{error}
					</div>
				)}
				<form onSubmit={onSubmit} className="space-y-4">
					<AuthInputField
						id="signup-name"
						label="Name"
						value={name}
						onChange={(event)=>onNameChange(event.target.value)}
						placeholder="name"
						icon={User}
					/>
					<AuthInputField
						id="signup-email"
						label="Email address"
						type="email"
						value={email}
						onChange={(event)=>onEmailChange(event.target.value)}
						placeholder="name@gmail.com"
						icon={Mail}
					/>
					<div className="space-y-2">
						<label
							className="block font-inter text-sm font-medium text-slate-600"
							htmlFor="signup-password"
						>
							PASSWORD
						</label>
						<div className="relative flex items-center rounded-lg border border-slate-300 bg-white focus-within:border-slate-500">
							<Lock className="w-5 h-5 absolute left-3.5 text-slate-500"/>
							<input
								id="signup-password"
								type={showPassword?"text":"password"}
								value={password}
								onChange={(event)=>onPasswordChange(event.target.value)}
								placeholder="At least 8 characters"
								required
								className="w-full bg-transparent border-none py-3 pl-11 pr-11 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0 font-inter"
							/>
							<button
								type="button"
								onClick={()=>setShowPassword((value)=>!value)}
								className="absolute right-3 p-1 text-slate-500 hover:text-slate-900"
								aria-label={showPassword?"Hide password":"Show password"}
							>
								{showPassword
									?<EyeOff className="w-4 h-4"/>
									:<Eye className="w-4 h-4"/>
								}
							</button>
						</div>
					</div>
					<div className="pt-2">
						<div className="flex items-start gap-2.5">
							<button
								type="button"
								aria-pressed={agreeTerms}
								onClick={toggleTerms}
								className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
									agreeTerms
										?"border-slate-900 bg-white text-slate-900"
										:"border-slate-300 bg-white text-slate-500"
								}`}
							>
								{agreeTerms&&<Check className="h-3.5 w-3.5 stroke-3"/>}
							</button>
							<span className="font-inter text-xs leading-snug text-slate-600">
								I agree to Syncsphere&apos;s{" "}
								<button type="button" onClick={()=>openLegalModal?.("terms")} className="text-slate-900 hover:text-slate-700 hover:underline">Terms of Service</button>
								{" "}&amp;{" "}
								<button type="button" onClick={()=>openLegalModal?.("privacy")} className="text-slate-900 hover:text-slate-700 hover:underline">Privacy Policy</button>.
							</span>
						</div>
					</div>
					<button
						type="submit"
						disabled={isSubmitting}
						className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
					>
						{isSubmitting
							?<><span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-950 border-t-transparent"/><span>Creating account...</span></>
							:<><span>Create Account</span><ArrowRight className="w-4 h-4 stroke-3"/></>
						}
					</button>
				</form>
				<div className="mt-6 text-center">
					<p className="font-inter text-sm text-slate-600">
						Already have an account?{" "}
						<button
							type="button"
							onClick={onNavigateToLogin}
							className="ml-1 cursor-pointer font-semibold text-slate-900 hover:text-slate-700 hover:underline"
						>
							Log In
						</button>
					</p>
				</div>
			</div>
		</section>
	);
};
