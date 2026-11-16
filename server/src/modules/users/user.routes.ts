import express from "express";
import {authMiddleware} from "../../middleware/auth.middleware.js";
import {getMyProfile,updateMyProfile,getUserProfile} from "./user.controller.js";

const router=express.Router();

router.get("/me",authMiddleware,getMyProfile);
router.patch("/me",authMiddleware,updateMyProfile);
router.get("/:username",getUserProfile);

export default router;
