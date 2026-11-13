import {UserRound} from "lucide-react";
import {useEffect,useMemo,useState} from "react";
import {ApiError} from "../api/profile";
import {ProfileDashboardHeader} from "../components/profile/ProfileDashboardHeader";
import {ProfileForm} from "../components/profile/ProfileForm";
import type {ProfileFormValues} from "../components/profile/ProfileForm";
import {ProfileLoadingState} from "../components/profile/ProfileLoadingState";
import {ProfileStatusCard} from "../components/profile/ProfileStatusCard";
import {ProfileSummary} from "../components/profile/ProfileSummary";
import {useUIStore} from "../features/uiStore";
import {useMyProfile,useUpdateProfile} from "../hooks/useProfile";
import {profileSchema} from "../schemas/profile";
import type {MyProfile,UpdateProfileInput} from "../types/profile";
import type {UserProfile} from "../types/UserProfile";

interface ProfileDashboardProps{
	user:UserProfile;
	token:string;
	onLogout:()=>void;
	onProfileUpdated:(user:UserProfile)=>void;
}

const toInputDate=(value?:string|null):string=>{
	if(!value) return "";
	const timestamp=Date.parse(value);
	return Number.isNaN(timestamp)?"":new Date(timestamp).toISOString().slice(0,10);
};

const toForm=(profile:MyProfile):ProfileFormValues=>({
	name:profile.name,
	username:profile.username,
	bio:profile.bio||"",
	location:profile.location||"",
	dateOfBirth:toInputDate(profile.dateOfBirth),
});

const toUpdate=(form:ProfileFormValues,initial:ProfileFormValues):UpdateProfileInput=>{
	const payload:UpdateProfileInput={};
	const username=form.username.trim().toLowerCase();
	const initialUsername=initial.username.trim().toLowerCase();
	const name=form.name.trim();
	const location=form.location.trim();

	if(name!==initial.name) payload.name=name;
	if(username!==initialUsername) payload.username=username;
	if(form.bio!==initial.bio) payload.bio=form.bio;
	if(location!==initial.location) payload.location=location;
	if(form.dateOfBirth!==initial.dateOfBirth){
		payload.dateOfBirth=form.dateOfBirth
			?new Date(`${form.dateOfBirth}T00:00:00.000Z`).toISOString()
			:null;
	}
	return payload;
};

export const ProfileDashboard=({
	user,
	token,
	onLogout,
	onProfileUpdated,
}:ProfileDashboardProps)=>{
	const profileQuery=useMyProfile(token);
	const updateMutation=useUpdateProfile(token);
	const showToast=useUIStore((state)=>state.showToast);
	const [form,setForm]=useState<ProfileFormValues>({
		name:"",
		username:"",
		bio:"",
		location:"",
		dateOfBirth:"",
	});
	const [editing,setEditing]=useState(false);
	const [savedMessage,setSavedMessage]=useState("");
	const profile=profileQuery.data;
	const initialForm=profile?toForm(profile):null;

	useEffect(()=>{
		const error=profileQuery.error;
		if(!(error instanceof ApiError)) return;
		if(error.status===401){
			onLogout();
		}
		else if(error.status===500){
			showToast("Unable to load your profile. Please try again.");
		}
	},[onLogout,profileQuery.error,showToast]);

	useEffect(()=>{
		const error=updateMutation.error;
		if(!(error instanceof ApiError)) return;
		if(error.status===401){
			onLogout();
		}
		else if(error.status===500){
			showToast("Unable to save your profile. Please try again.");
		}
	},[onLogout,showToast,updateMutation.error]);

	const validation=useMemo(()=>profileSchema.safeParse(form),[form]);
	const validationErrors=validation.success
		?{}
		:validation.error.flatten().fieldErrors;
	const payload=validation.success&&initialForm
		?toUpdate(validation.data,initialForm)
		:{};
	const isDirty=Object.keys(payload).length>0;
	const mutationError=updateMutation.error instanceof ApiError?updateMutation.error:null;
	const isMissing=(profileQuery.error instanceof ApiError&&profileQuery.error.status===404)
		||mutationError?.status===404;
	const mutationUsernameError=mutationError&&(mutationError.status===409
		||(mutationError.status===400&&mutationError.message.toLowerCase().includes("username")))
		?mutationError.message
		:"";
	const visibleFormError=mutationError&&mutationError.status===400&&!mutationUsernameError
		?mutationError.message
		:mutationError?.status===404
			?"Your profile could not be found. Reload to try again."
			:"";

	const updateField=(field:keyof ProfileFormValues,value:string)=>{
		setForm((current)=>({...current,[field]:value}));
		setSavedMessage("");
		updateMutation.reset();
	};

	const startEditing=()=>{
		if(initialForm) setForm({...initialForm});
		setEditing(true);
		setSavedMessage("");
	};

	const cancelEditing=()=>{
		if(initialForm) setForm({...initialForm});
		setEditing(false);
		updateMutation.reset();
	};

	const handleSubmit=async(event:React.FormEvent<HTMLFormElement>)=>{
		event.preventDefault();
		setSavedMessage("");
		if(!validation.success||!isDirty) return;
		const normalizedForm={...form,username:form.username.trim().toLowerCase()};
		setForm(normalizedForm);
		try{
			const updated=await updateMutation.mutateAsync(payload);
			setForm(toForm(updated));
			setEditing(false);
			setSavedMessage("Your profile has been updated.");
			onProfileUpdated({
				...user,
				name:updated.name,
				username:updated.username,
				bio:updated.bio||"",
				location:updated.location||"",
				dateOfBirth:updated.dateOfBirth||undefined,
				avatarUrl:updated.avatar||undefined,
			});
		}
		catch{
			return;
		}
	};

	const retry=()=>{
		updateMutation.reset();
		void profileQuery.refetch();
	};

	return (
		<main className="mx-auto w-full max-w-6xl grow px-4 py-8 sm:px-8 sm:py-10 lg:px-12">
			<ProfileDashboardHeader username={profile?.username}/>
			{profileQuery.isPending
				?<ProfileLoadingState/>
				:isMissing
					?<ProfileStatusCard
						title="Profile not found"
						description="Your profile is unavailable right now."
						onRetry={retry}
						icon={UserRound}
					/>
					:profileQuery.isError
						?<ProfileStatusCard
							title="We couldn’t load your profile"
							description="Please check your connection and try again."
							onRetry={retry}
							alert
						/>
						:profile&&(
							<div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
								<ProfileSummary profile={profile}/>
								<ProfileForm
									profile={profile}
									form={form}
									editing={editing}
									savedMessage={savedMessage}
									visibleError={visibleFormError}
									mutationUsernameError={mutationUsernameError}
									validationErrors={validationErrors}
									isDirty={isDirty}
									isValid={validation.success}
									isSaving={updateMutation.isPending}
									onStartEditing={startEditing}
									onCancel={cancelEditing}
									onUpdateField={updateField}
									onSubmit={handleSubmit}
								/>
							</div>
						)
			}
		</main>
	);
};
