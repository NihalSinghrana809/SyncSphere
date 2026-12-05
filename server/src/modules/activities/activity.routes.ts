import {Router} from "express";
import {authMiddleware} from "../../middleware/auth.middleware.js";
import {validateBody} from "../../middleware/validate.middleware.js";
import activityController from "./activity.controller.js";
import {createActivitySchema,updateActivitySchema} from "./activity.validation.js";

const router=Router();

router.use(authMiddleware);

router.post("/",validateBody(createActivitySchema),activityController.createActivity);
router.get("/",activityController.getUserActivities);
router.get("/:id",activityController.getActivityById);
router.patch("/:id",validateBody(updateActivitySchema),activityController.updateActivity);
router.delete("/:id",activityController.deleteActivity);

export default router;