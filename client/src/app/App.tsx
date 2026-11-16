import {useSyncSphereApp} from "../hooks/useSyncSphereApp";
import {MainLayout} from "../layouts/MainLayout";
import {AppRoutes} from "./router";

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
		<MainLayout
			currentView={currentView}
			isAuthenticated={Boolean(user)}
			toastMessage={toastMessage}
			setCurrentView={setCurrentView}
		>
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
		</MainLayout>
	);
}
