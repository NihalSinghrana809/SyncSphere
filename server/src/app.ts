import express from "express";
import cookieParser from "cookie-parser";
import apiRouter from "./routes/index.js";
import {errorMiddleware} from "./middleware/error.middleware.js";

const app=express();

app.use((req,res,next)=>{
	res.header("Access-Control-Allow-Origin", "*");
	res.header(
		"Access-Control-Allow-Methods",
		"GET,POST,PUT,DELETE,OPTIONS",
	);
	res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
	if(req.method==="OPTIONS"){
		return res.sendStatus(204);
	}
	return next();
});

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.get("/",(_req,res)=>{
	res.json({
		status:"ok"
	});
});

app.use("/api",apiRouter);

app.use(errorMiddleware);

export default app;
