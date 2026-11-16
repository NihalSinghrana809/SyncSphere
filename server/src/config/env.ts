import dotenv from "dotenv";

dotenv.config();

export const env={
	PORT: Number(process.env.PORT)||3000,
	MONGODB_URI: process.env.MONGODB_URI as string,
	JWT_SECRET: process.env.JWT_SECRET,
};
