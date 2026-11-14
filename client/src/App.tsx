import {CheckCircle2} from "lucide-react";
import {Footer} from "./components/auth/Footer";
import {Navbar} from "./components/auth/Navbar";
import {useSyncSphereApp} from "./hooks/useSyncSphereApp";
import {AppRoutes} from "./routes/Auth";

export default function App() {
	const {
		user,
		token,
		isRestoringSession,
		currentView,
		toastMessage,
		setCurrentView,
		setForgotPasswordOpen,
		handleLoginSuccess,
		handleSignUpSuccess,
		handleLogout,
		handleProfileUpdated,
		onReturnToLogin,
		onNavigateToLogin,
	}=useSyncSphereApp();

	return (
		<div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-slate-200 selection:text-slate-900">
			{toastMessage&&(
				<div className="fixed top-20 right-6 z-50 flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-900 shadow-lg animate-fade-in">
					<CheckCircle2 className="w-4 h-4 text-emerald-400"/>
					<span>{toastMessage}</span>
				</div>
			)}
			<Navbar
				currentView={currentView}
				isAuthenticated={Boolean(user)}
				setCurrentView={setCurrentView}
			/>
			<AppRoutes
				user={user}
				token={token}
				isRestoringSession={isRestoringSession}
				onLoginSuccess={handleLoginSuccess}
				onSignUpSuccess={handleSignUpSuccess}
				onLogout={handleLogout}
				onProfileUpdated={handleProfileUpdated}
				onReturnToLogin={onReturnToLogin}
				onOpenForgotPassword={()=>setForgotPasswordOpen(true)}
				onNavigateToLogin={onNavigateToLogin}
			/>
			<Footer/>
		</div>
	);
}
