import {UserRound} from "lucide-react";
import {useEffect} from "react";
import {useParams} from "react-router-dom";
import {ApiError} from "../../../services/api/client";
import {useUIStore} from "../../../store/uiStore";
import {usePublicProfile} from "../hooks/useProfile";
import {ProfileStatusCard} from "./ProfileStatusCard";
import {PublicProfileCard} from "./PublicProfileCard";
import {PublicProfileLoadingState} from "./PublicProfileLoadingState";

export const PublicProfile=()=>{
	const {username=""}=useParams();
	const profileQuery=usePublicProfile(username);
	const showToast=useUIStore((state)=>state.showToast);
	const profile=profileQuery.data;

	useEffect(()=>{
		if(profileQuery.error instanceof ApiError&&profileQuery.error.status===500){
			showToast("Unable to load this profile. Please try again.");
		}
	},[profileQuery.error,showToast]);

	if(profileQuery.isPending){
		return <PublicProfileLoadingState/>;
	}

	if(profileQuery.error instanceof ApiError&&profileQuery.error.status===404){
		return (
			<main className="mx-auto flex w-full max-w-4xl grow items-center justify-center px-4 py-10 sm:px-8">
				<ProfileStatusCard
					title="Profile not found"
					description={`There’s no public profile for @${username}.`}
					onRetry={()=>void profileQuery.refetch()}
					icon={UserRound}
				/>
			</main>
		);
	}

	if(profileQuery.isError||!profile){
		return (
			<main className="mx-auto flex w-full max-w-4xl grow items-center justify-center px-4 py-10 sm:px-8">
				<ProfileStatusCard
					title="We couldn’t load this profile"
					description="Please check your connection and try again."
					onRetry={()=>void profileQuery.refetch()}
					alert
				/>
			</main>
		);
	}

	return <PublicProfileCard profile={profile}/>;
};
