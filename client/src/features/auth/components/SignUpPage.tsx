import {useState} from "react";
import type {FormEvent} from "react";
import {AuthLayout} from "../../../layouts/AuthLayout";
import type {UserProfile} from "../../../types/UserProfile";
import {registerUser} from "../services/auth.service";
import {AuthHeroPanel} from "./HeroPanel";
import {SignUpForm} from "./SignUpForm";

interface SignUpPageProps{
	onSignUpSuccess:(user:UserProfile,token?:string)=>void;
	onNavigateToLogin:()=>void;
	openLegalModal?:(type:"privacy"|"terms")=>void;
}

const ATHLETE_IMAGE_URL="https://lh3.googleusercontent.com/aida-public/AB6AXuCA5HpISO2dHkA5P52_rMFVzhe4mfOMlpJHuh7M9wnt1MCpuLYsVmlBtaZgCcxE_AmHXA4GlAgFNTl1vDOjnoPxiZeid2XKx0V2qiKS7SF2FlQkHNBnYtmzASP1TQnj1E0hqlZJko0IprLSqCaC266r3Bytr2yb0E1cJ7dorDzTuoKqNWE4wEMW34x89WUPTA1G3BLB6E5J5Dz3k8zeTm8o-ipjeSh9CFLbesVCnolM8Qt7hGhAP0kS8qjVdK8v8t9T-tGs-PdzzQ4";

export const SignUpPage=({
	onSignUpSuccess,
	onNavigateToLogin,
	openLegalModal,
}:SignUpPageProps)=>{
	const [name,setName]=useState("");
	const [email,setEmail]=useState("");
	const [password,setPassword]=useState("");
	const [agreeTerms,setAgreeTerms]=useState(true);
	const [isSubmitting,setIsSubmitting]=useState(false);
	const [error,setError]=useState("");

	const handleSubmit=async(event:FormEvent<HTMLFormElement>):Promise<void>=>{
		event.preventDefault();
		setError("");
		if(!name.trim()){
			setError("Please enter your full name.");
			return;
		}
		if(!email.includes("@")){
			setError("Please provide a valid email address.");
			return;
		}
		if(password.length<8){
			setError("Password should be at least 8 characters long.");
			return;
		}
		if(!agreeTerms){
			setError("Please accept the Terms of Service & Privacy Policy.");
			return;
		}
		setIsSubmitting(true);
		try{
			const response=await registerUser(
				name.trim(),
				email.trim().toLowerCase(),
				password,
			);
			const user:UserProfile={
				name:
					response.user.username||
					response.user.email.split("@")[0]||
					name.trim(),
				email:response.user.email,
				username:response.user.username||"",
			};
			onSignUpSuccess(user,response.token);
		}
		catch(apiError){
			setError(
				apiError instanceof Error
					?apiError.message
					:"Unable to create your account right now.",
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
					badgeLabel="Athlete onboarding"
					title={"Elevate\nyour baseline."}
					subtitle="Join thousands of pro athletes leveraging predictive readiness scores."
					imageUrl={ATHLETE_IMAGE_URL}
				/>
			}
		>
			<SignUpForm
				name={name}
				email={email}
				password={password}
				agreeTerms={agreeTerms}
				error={error}
				isSubmitting={isSubmitting}
				onNameChange={setName}
				onEmailChange={setEmail}
				onPasswordChange={setPassword}
				onAgreeTermsChange={setAgreeTerms}
				onSubmit={handleSubmit}
				onNavigateToLogin={onNavigateToLogin}
				openLegalModal={openLegalModal}
			/>
		</AuthLayout>
	);
};

export default SignUpPage;
