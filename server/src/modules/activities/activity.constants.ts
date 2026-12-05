export const ACTIVITY_TYPES=[
	"running",
	"walking",
	"cycling",
	"workout",
	"other"
] as const;

export type ActivityType=(typeof ACTIVITY_TYPES)[number];

export const ACTIVITY_VISIBILITY=[
	"public",
	"followers",
	"private"
] as const;

export type ActivityVisibility=(typeof ACTIVITY_VISIBILITY)[number];