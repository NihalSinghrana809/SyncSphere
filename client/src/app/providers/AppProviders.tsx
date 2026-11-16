import type {ReactNode} from "react";
import {Provider} from "react-redux";
import {BrowserRouter} from "react-router-dom";
import {QueryClient,QueryClientProvider} from "@tanstack/react-query";
import {store} from "../../store";

const queryClient=new QueryClient();

interface AppProvidersProps{
	children:ReactNode;
}

export const AppProviders=({children}:AppProvidersProps)=>(
	<Provider store={store}>
		<QueryClientProvider client={queryClient}>
			<BrowserRouter>
				{children}
			</BrowserRouter>
		</QueryClientProvider>
	</Provider>
);
