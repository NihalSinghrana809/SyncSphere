import {Edit3} from "lucide-react";
import type {FormEvent} from "react";
import type {MyProfile} from "../../types/profile";

export interface ProfileFormValues{
	name:string;
	username:string;
	bio:string;
	location:string;
	dateOfBirth:string;
}

export type ProfileFieldErrors=Partial<Record<keyof ProfileFormValues,string[]>>;

interface ProfileFormProps{
	profile:MyProfile;
	form:ProfileFormValues;
	editing:boolean;
	savedMessage:string;
	visibleError:string;
	mutationUsernameError:string;
	validationErrors:ProfileFieldErrors;
	isDirty:boolean;
	isValid:boolean;
	isSaving:boolean;
	onStartEditing:()=>void;
	onCancel:()=>void;
	onUpdateField:(field:keyof ProfileFormValues,value:string)=>void;
	onSubmit:(event:FormEvent<HTMLFormElement>)=>void;
}

const formatDate=(value?:string|null):string=>{
	if(!value) return "";
	const timestamp=Date.parse(value);
	if(Number.isNaN(timestamp)) return "";
	const date=new Date(timestamp).toISOString().slice(0,10);
	return new Date(`${date}T00:00:00`).toLocaleDateString(undefined,{
		year:"numeric",
		month:"long",
		day:"numeric",
	});
};

export const ProfileForm=({
	profile,
	form,
	editing,
	savedMessage,
	visibleError,
	mutationUsernameError,
	validationErrors,
	isDirty,
	isValid,
	isSaving,
	onStartEditing,
	onCancel,
	onUpdateField,
	onSubmit,
}:ProfileFormProps)=>(
	<section className="surface-panel min-w-0 rounded-xl p-8">
		<div className="mb-6 flex items-start justify-between gap-4">
			<div>
				<h2 className="text-lg font-semibold text-white">Personal details</h2>
				<p className="mt-1 text-sm text-slate-400">
					{editing?"Edit your public profile information.":"These details are shown on your profile."}
				</p>
			</div>
			{!editing&&(
				<button type="button" onClick={onStartEditing} className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-800 px-3 py-2 text-sm font-semibold text-slate-300 hover:border-slate-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500">
					<Edit3 className="h-4 w-4"/>
					Edit
				</button>
			)}
		</div>
		<div aria-live="polite">
			{savedMessage&&<p role="status" className="mb-5 rounded-lg border border-emerald-900 bg-emerald-950/40 p-3 text-sm text-emerald-300">{savedMessage}</p>}
			{visibleError&&<p role="alert" className="mb-5 rounded-lg border border-red-900 bg-red-950/40 p-3 text-sm text-red-300">{visibleError}</p>}
		</div>
		{editing
			?<form onSubmit={onSubmit} className="space-y-5" noValidate>
				<div className="grid gap-5 sm:grid-cols-2">
					<label className="block min-w-0 text-sm font-medium text-slate-400">
						Name
						<input
							required
							maxLength={100}
							value={form.name}
							onChange={(event)=>onUpdateField("name",event.target.value)}
							aria-invalid={Boolean(validationErrors.name?.[0])}
							className="mt-2 w-full min-w-0 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-3 text-sm text-slate-100 outline-none focus:border-slate-500"
						/>
						{validationErrors.name?.[0]&&<span className="mt-1 block text-xs text-[#ffb4ab]">{validationErrors.name[0]}</span>}
					</label>
					<label className="block min-w-0 text-sm font-medium text-slate-400">
						Username
						<input
							required
							minLength={3}
							maxLength={30}
							value={form.username}
							onChange={(event)=>onUpdateField("username",event.target.value)}
							aria-invalid={Boolean(mutationUsernameError||validationErrors.username?.[0])}
							aria-describedby={mutationUsernameError||validationErrors.username?.[0]?"username-error":undefined}
							className="mt-2 w-full min-w-0 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-3 text-sm text-slate-100 outline-none focus:border-slate-500"
						/>
						{(mutationUsernameError||validationErrors.username?.[0])&&<span id="username-error" role="alert" className="mt-1 block text-xs text-[#ffb4ab]">{mutationUsernameError||validationErrors.username?.[0]}</span>}
					</label>
				</div>
				<label className="block text-sm font-medium text-slate-400">
					Bio
					<textarea
						maxLength={250}
						rows={4}
						value={form.bio}
						onChange={(event)=>onUpdateField("bio",event.target.value)}
						aria-invalid={Boolean(validationErrors.bio?.[0])}
						className="mt-2 w-full resize-y rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-slate-500"
					/>
					{validationErrors.bio?.[0]&&<span className="mt-1 block text-xs text-[#ffb4ab]">{validationErrors.bio[0]}</span>}
				</label>
				<div className="grid gap-5 sm:grid-cols-2">
					<label className="block min-w-0 text-sm font-medium text-slate-400">
						Location
						<input
							value={form.location}
							onChange={(event)=>onUpdateField("location",event.target.value)}
							placeholder="City, country"
							className="mt-2 w-full min-w-0 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-500 focus:border-slate-500"
						/>
					</label>
					<label className="block min-w-0 text-sm font-medium text-slate-400">
						Date of birth
						<input
							type="date"
							value={form.dateOfBirth}
							onChange={(event)=>onUpdateField("dateOfBirth",event.target.value)}
							aria-invalid={Boolean(validationErrors.dateOfBirth?.[0])}
							className="mt-2 w-full min-w-0 rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-3 text-sm text-slate-100 outline-none focus:border-slate-500"
						/>
						{validationErrors.dateOfBirth?.[0]&&<span className="mt-1 block text-xs text-[#ffb4ab]">{validationErrors.dateOfBirth[0]}</span>}
					</label>
				</div>
				<div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center">
					<button type="button" onClick={onCancel} className="rounded-lg border border-slate-800 px-5 py-3 text-sm font-semibold text-slate-300 hover:border-slate-600 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500">Cancel</button>
					<button type="submit" disabled={!isDirty||!isValid||isSaving} className="rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-500 disabled:cursor-not-allowed disabled:opacity-50">
						{isSaving?"Saving…":"Save changes"}
					</button>
				</div>
			</form>
			:<dl className="grid gap-5 sm:grid-cols-2">
				<div>
					<dt className="text-xs font-medium text-slate-500">Name</dt>
					<dd className="mt-2 break-words text-sm text-slate-200">{profile.name}</dd>
				</div>
				<div>
					<dt className="text-xs font-medium text-slate-500">Username</dt>
					<dd className="mt-2 break-all text-sm text-slate-200">@{profile.username}</dd>
				</div>
				<div className="sm:col-span-2">
					<dt className="text-xs font-medium text-slate-500">Bio</dt>
					<dd className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-200">{profile.bio||"No bio added."}</dd>
				</div>
				<div>
					<dt className="text-xs font-medium text-slate-500">Location</dt>
					<dd className="mt-2 break-words text-sm text-slate-200">{profile.location||"Not specified"}</dd>
				</div>
				<div>
					<dt className="text-xs font-medium text-slate-500">Date of birth</dt>
					<dd className="mt-2 text-sm text-slate-200">{formatDate(profile.dateOfBirth)||"Not specified"}</dd>
				</div>
			</dl>
		}
	</section>
);
