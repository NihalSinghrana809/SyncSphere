import type {FC} from "react";
import type {UserProfile} from "../../../types/UserProfile";

export interface DashboardViewProps{
	user:UserProfile;
	onLogout:()=>void;
	onReturnToLogin: ()=>void;
}

export const DashboardView:FC<DashboardViewProps>=()=>(
	<main className="mx-auto w-full max-w-6xl grow px-4 py-8 sm:px-8 lg:px-12">
	</main>
);
