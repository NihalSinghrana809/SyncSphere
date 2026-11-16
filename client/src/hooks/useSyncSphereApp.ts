import {useCallback, useEffect, useRef, useState} from "react";
import {useLocation, useNavigate} from "react-router-dom";
import {clearAuthSession, setSession, setUser} from "../features/auth/store/authSlice";
import {getCurrentUser} from "../features/auth/services/auth.service";
import {
	clearStoredAuthToken,
	getStoredAuthToken,
	setStoredAuthToken,
} from "../services/storage/session";
import {useUIStore} from "../store/uiStore";
import type {AppView} from "../types/navigation";
import type {UserProfile} from "../types/UserProfile";
import {useAppDispatch, useAppSelector} from "./redux";

const buildProfile=(
	user:{username?:string;email:string},
):UserProfile=>({
	name:user.username||user.email.split("@")[0]||"Syncsphere Athlete",
	email:user.email,
	username:user.username||"",
});

const getCurrentView=(pathname:string):AppView=>{
	if(pathname==="/signup") return "signup";
	if(pathname==="/dashboard") return "dashboard";
	if(pathname==="/profile") return "profile";
	return "login";
};

export const useSyncSphereApp=()=>{
	const navigate=useNavigate();
	const location=useLocation();
	const dispatch=useAppDispatch();
	const hasStartedSessionRestore=useRef(false);
	const initialPathname=useRef(location.pathname);
	const [isRestoringSession,setIsRestoringSession]=useState(true);
	const user=useAppSelector((state)=>state.auth.user);
	const token=useAppSelector((state)=>state.auth.token);
	const forgotPasswordOpen=useUIStore((state)=>state.forgotPasswordOpen);
	const toastMessage=useUIStore((state)=>state.toastMessage);
	const setForgotPasswordOpen=useUIStore((state)=>state.setForgotPasswordOpen);
	const showToast=useUIStore((state)=>state.showToast);

	const currentView=getCurrentView(location.pathname);

	const setCurrentView=useCallback(
		(view:AppView)=>{
			const nextRoute=
				view==="login"
					? "/"
					:view==="signup"
						? "/signup"
						:view==="profile"
							? "/profile"
							:"/dashboard";
			navigate(nextRoute);
		},
		[navigate],
	);

	const persistSession=useCallback(
		(token:string,authenticatedUser:UserProfile)=>{
			setStoredAuthToken(token);
			dispatch(setSession({token,user:authenticatedUser}));
			setCurrentView("dashboard");
		},
		[dispatch,setCurrentView],
	);

	const clearSession=useCallback(()=>{
		clearStoredAuthToken();
		dispatch(clearAuthSession());
		setCurrentView("login");
	}, [dispatch,setCurrentView]);

	useEffect(()=>{
		if(hasStartedSessionRestore.current) return;
		hasStartedSessionRestore.current=true;

		const restoreSession=async()=>{
			const token=getStoredAuthToken();
			if(!token){
				setIsRestoringSession(false);
				return;
			}

			try{
				const response=await getCurrentUser(token);
				const authenticatedUser=buildProfile(response.user);
				dispatch(setSession({token,user:authenticatedUser}));
				if(initialPathname.current==="/"){
					setCurrentView("dashboard");
				}
			}
			catch{
				clearStoredAuthToken();
				dispatch(clearAuthSession());
			}finally{
				setIsRestoringSession(false);
			}
		};

		void restoreSession();
	}, [dispatch,setCurrentView]);

	const handleLoginSuccess=useCallback(
		(loggedInUser:UserProfile,token?:string)=>{
			if(token){
				persistSession(token,loggedInUser);
			}else{
				dispatch(setUser(loggedInUser));
			}
			setCurrentView("dashboard");
			showToast(
				`Welcome back, ${loggedInUser.name}.Telemetry synchronized.`,
			);
		},
		[dispatch,persistSession,setCurrentView,showToast],
	);

	const handleSignUpSuccess=useCallback(
		(newUser:UserProfile,token?:string)=>{
			if(token){
				persistSession(token,newUser);
			}else{
				dispatch(setUser(newUser));
			}
			setCurrentView("dashboard");
			showToast(
				`Account calibrated for ${newUser.name}.Welcome to Syncsphere!`,
			);
		},
		[dispatch,persistSession,setCurrentView,showToast],
	);

	const handleLogout=useCallback(()=>{
		clearSession();
		showToast("Logged out of telemetry session.");
	}, [clearSession, showToast]);

	const handleProfileUpdated=useCallback((updatedUser:UserProfile)=>{
		dispatch(setUser(updatedUser));
	},[dispatch]);

	const handleReturnToLogin=useCallback(()=>{
		clearSession();
	}, [clearSession]);

	return {
		user,
		token,
		isRestoringSession,
		currentView,
		forgotPasswordOpen,
		toastMessage,
		setCurrentView,
		setForgotPasswordOpen,
		handleLoginSuccess,
		handleSignUpSuccess,
		handleLogout,
		handleProfileUpdated,
		onReturnToLogin:handleReturnToLogin,
		onNavigateToLogin:()=>setCurrentView("login"),
	};
};
