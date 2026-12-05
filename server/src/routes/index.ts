import {Router} from "express";
import activityRoutes from "../modules/activities/activity.routes.js";
import authRoutes from "../modules/auth/auth.routes.js";
import userRoutes from "../modules/users/user.routes.js";

const router=Router();

router.use("/auth",authRoutes);
router.use("/user",userRoutes);
router.use("/activities",activityRoutes);

export default router;
