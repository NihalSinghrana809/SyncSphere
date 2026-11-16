import {Navigate, Route, Routes} from "react-router-dom";
import type {UserProfile} from "../types/UserProfile";
import {LoginPage} from "../features/auth/components/LoginPage";
import {SignUpPage} from "../features/auth/components/SignUpPage";
import {DashboardPage} from "../features/dashboard/components/DashboardPage";
import {ProfileDashboard} from "../features/users/components/ProfileDashboard";
import {PublicProfile} from "../features/users/components/PublicProfile";

interface AppRoutesProps {
	user:UserProfile|null;
	token:string|null;
	isRestoringSession:boolean;
	onLoginSuccess:(user:UserProfile,token?:string)=>void;
	onSignUpSuccess:(user:UserProfile,token?:string)=>void;
	onLogout:()=>void;
	onProfileUpdated:(user:UserProfile)=>void;
	onReturnToLogin:()=>void;
	onOpenForgotPassword:()=>void;
	onNavigateToLogin:()=>void;
}

export const AppRoutes=({
	user,
	token,
	isRestoringSession,
	onLoginSuccess,
	onSignUpSuccess,
	onLogout,
	onProfileUpdated,
	onReturnToLogin,
	onOpenForgotPassword,
	onNavigateToLogin,
}:AppRoutesProps)=>{
	return (
		<Routes>
			<Route path="/u/:username" element={<PublicProfile/>}/>
			<Route
				path="/"
				element={
					<LoginPage
						onLoginSuccess={onLoginSuccess}
						onOpenForgotPassword={onOpenForgotPassword}
					/>
				}
			/>
			<Route
				path="/signup"
				element={
					<SignUpPage
						onSignUpSuccess={onSignUpSuccess}
						onNavigateToLogin={onNavigateToLogin}
						openLegalModal={()=>undefined}
					/>
				}
			/>
			<Route
				path="/dashboard"
				element={isRestoringSession?null:!user?<Navigate to="/" replace/>:
					<DashboardPage
						user={user}
						onLogout={onLogout}
						onReturnToLogin={onReturnToLogin}
					/>
				}
			/>
			<Route
				path="/profile"
				element={isRestoringSession?null:!user||!token?<Navigate to="/" replace/>:
					<ProfileDashboard
						user={user}
						token={token}
						onLogout={onLogout}
						onProfileUpdated={onProfileUpdated}
					/>
				}
			/>
			<Route path="*" element={<Navigate to="/" replace/>}/>
		</Routes>
	);
};
