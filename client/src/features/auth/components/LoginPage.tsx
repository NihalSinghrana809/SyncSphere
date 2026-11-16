import {ShieldCheck} from "lucide-react";
import {useState} from "react";
import type {FormEvent} from "react";
import {AuthLayout} from "../../../layouts/AuthLayout";
import type {UserProfile} from "../../../types/UserProfile";
import {loginUser} from "../services/auth.service";
import {AuthHeroPanel} from "./HeroPanel";
import {LoginForm} from "./LoginForm";

interface LoginPageProps{
	onLoginSuccess:(user:UserProfile,token?:string)=>void;
	onOpenForgotPassword:()=>void;
}

export const LoginPage=({
	onLoginSuccess,
	onOpenForgotPassword,
}:LoginPageProps)=> {
	const [email,setEmail]=useState("");
	const [password,setPassword]=useState("");
	const [isSubmitting,setIsSubmitting]=useState(false);
	const [error,setError]=useState("");

	const handleSubmit=async(event:FormEvent<HTMLFormElement>):Promise<void>=>{
		event.preventDefault();
		setError("");
		if(!email.trim()||!password.trim()){
			setError("Please enter your email and password.");
			return;
		}
		setIsSubmitting(true);
		try{
			const response=await loginUser(email.trim().toLowerCase(),password);
			const user:UserProfile={
				name:
					response.user.username||
					response.user.email.split("@")[0]||
					"Syncsphere Athlete",
				email:response.user.email,
				username:response.user.username||"",
			};
			onLoginSuccess(user,response.token);
		}
		catch(apiError){
			setError(
				apiError instanceof Error
					?apiError.message
					:"Unable to sign in right now.",
			);
		}
		finally{
			setIsSubmitting(false);
		}
	};

	return (
		<AuthLayout
			hero={
				<AuthHeroPanel
					badgeLabel="Performance intelligence"
					title={"Train smarter.\nRecover faster."}
					subtitle="Bring your training load, recovery score, and sprint readiness into a single athlete dashboard."
					imageUrl="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80"
					icon={ShieldCheck}
				/>
			}
		>
			<LoginForm
				email={email}
				password={password}
				error={error}
				isSubmitting={isSubmitting}
				onEmailChange={setEmail}
				onPasswordChange={setPassword}
				onSubmit={handleSubmit}
				onOpenForgotPassword={onOpenForgotPassword}
			/>
		</AuthLayout>
	);
};

export default LoginPage;
