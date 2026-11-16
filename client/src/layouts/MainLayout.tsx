import type {ReactNode} from "react";
import {Footer} from "../components/common/Footer";
import {Toast} from "../components/feedback/Toast";
import {Navbar} from "../components/navigation/Navbar";
import type {AppView} from "../types/navigation";

interface MainLayoutProps{
	currentView:AppView;
	isAuthenticated:boolean;
	toastMessage:string|null;
	setCurrentView:(view:AppView)=>void;
	children:ReactNode;
}

export const MainLayout=({
	currentView,
	isAuthenticated,
	toastMessage,
	setCurrentView,
	children,
}:MainLayoutProps)=>(
	<div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-slate-200 selection:text-slate-900">
		{toastMessage&&<Toast message={toastMessage}/>}
		<Navbar
			currentView={currentView}
			isAuthenticated={isAuthenticated}
			setCurrentView={setCurrentView}
		/>
		{children}
		<Footer/>
	</div>
);
