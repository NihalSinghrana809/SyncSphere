import {AUTH_TOKEN_KEY} from "../../constants";

export const getStoredAuthToken=():string|null=>
	sessionStorage.getItem(AUTH_TOKEN_KEY);

export const setStoredAuthToken=(token:string):void=>{
	sessionStorage.setItem(AUTH_TOKEN_KEY,token);
};

export const clearStoredAuthToken=():void=>{
	sessionStorage.removeItem(AUTH_TOKEN_KEY);
};
