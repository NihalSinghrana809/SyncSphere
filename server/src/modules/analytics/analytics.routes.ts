import {Router} from "express";
import {authMiddleware} from "../../middleware/auth.middleware.js";
import analyticsController from "./analytics.controller.js";

const router=Router();

router.use(authMiddleware);

router.get("/stats",analyticsController.getOverallStats);
router.get("/stats/weekly",analyticsController.getWeeklyStats);
router.get("/stats/monthly",analyticsController.getMonthlyStats);
router.get("/records",analyticsController.getPersonalRecords);

export default router;
