import type {ReactNode} from "react";

interface AuthLayoutProps{
	hero:ReactNode;
	children:ReactNode;
}

export const AuthLayout=({hero,children}:AuthLayoutProps)=>(
	<main className="grow flex flex-col lg:flex-row min-h-[calc(100vh-140px)]">
		{hero}
		{children}
	</main>
);
