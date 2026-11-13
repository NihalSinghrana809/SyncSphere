import {ArrowRight,Eye,EyeOff,Lock,Mail} from "lucide-react";
import {useState} from "react";
import type {FormEvent} from "react";
import {AuthInputField} from "./InputField";

interface LoginFormProps{
	email:string;
	password:string;
	error:string;
	isSubmitting:boolean;
	onEmailChange:(value:string)=>void;
	onPasswordChange:(value:string)=>void;
	onSubmit:(event:FormEvent<HTMLFormElement>)=>void;
	onNavigateToSignUp:()=>void;
	onOpenForgotPassword:()=>void;
}

export const LoginForm=({
	email,
	password,
	error,
	isSubmitting,
	onEmailChange,
	onPasswordChange,
	onSubmit,
	onNavigateToSignUp,
	onOpenForgotPassword,
}:LoginFormProps)=> {
	const [showPassword,setShowPassword]=useState(false);

	return (
		<section className="relative flex w-full items-center justify-center bg-[#0B0F17] p-4 sm:p-8 lg:w-1/2 lg:p-16">
			<div className="w-full max-w-md rounded-xl border border-slate-800 bg-[#111827] p-8">
				<div className="mb-6">
					<p className="mb-2 font-inter text-xs font-semibold text-slate-400">
						Sign in
					</p>
					<h2 className="mb-2 font-montserrat text-2xl font-semibold tracking-tight text-white sm:text-3xl">
						Welcome back athlete
					</h2>
				</div>
				{error&&(
					<div role="alert" className="mb-4 rounded-lg border border-red-900 bg-red-950/40 p-3 text-xs font-medium text-red-300">
						{error}
					</div>
				)}
				<form onSubmit={onSubmit} className="space-y-4">
					<AuthInputField
						id="login-email"
						label="email address"
						type="email"
						value={email}
						onChange={(event)=>onEmailChange(event.target.value)}
						placeholder="name@gmail.com"
						icon={Mail}
					/>
					<div className="space-y-2">
						<div className="flex items-center justify-between">
							<label
								className="block font-inter text-sm font-medium text-slate-400"
								htmlFor="login-password"
							>
								password
							</label>
							<button
								type="button"
								onClick={onOpenForgotPassword}
								className="text-xs font-medium text-slate-400 hover:text-white hover:underline"
							>
								Forgot password?
							</button>
						</div>
						<div className="relative flex items-center rounded-lg border border-slate-800 bg-slate-950/60 focus-within:border-slate-500">
							<Lock className="w-5 h-5 absolute left-3.5 text-slate-500"/>
							<input
								id="login-password"
								type={showPassword?"text":"password"}
								value={password}
								onChange={(event)=>onPasswordChange(event.target.value)}
								placeholder="Enter your password"
								required
								className="w-full bg-transparent border-none py-3 pl-11 pr-11 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-0 font-inter"
							/>
							<button
								type="button"
								onClick={()=>setShowPassword((value)=>!value)}
								className="absolute right-3 p-1 text-slate-500 hover:text-white"
								aria-label={showPassword?"Hide password":"Show password"}
							>
								{showPassword
									?<EyeOff className="w-4 h-4"/>
									:<Eye className="w-4 h-4"/>
								}
							</button>
						</div>
					</div>
					<button
						type="submit"
						disabled={isSubmitting}
						className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-white py-3.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
					>
						{isSubmitting
							?<><span className="h-4 w-4 animate-spin rounded-full border-2 border-[#002c72] border-t-transparent"/><span>Connecting...</span></>
							:<><span>Access dashboard</span><ArrowRight className="w-4 h-4 stroke-3"/></>
						}
					</button>
				</form>
				<div className="mt-6 text-center">
					<p className="font-inter text-sm text-[#c3c6d6]">
						<span className="text-slate-400">Need a profile?</span>{" "}
						<button
							type="button"
							onClick={onNavigateToSignUp}
							className="ml-1 cursor-pointer font-semibold text-slate-200 hover:text-white hover:underline"
						>
							Create account
						</button>
					</p>
				</div>
			</div>
		</section>
	);
};
