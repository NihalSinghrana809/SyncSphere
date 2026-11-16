import app from "./app.js";
import connectDB from "./config/database.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";

void connectDB();

app.listen(env.PORT,()=>{
	logger.info(`Server running on port ${env.PORT}`);
});
