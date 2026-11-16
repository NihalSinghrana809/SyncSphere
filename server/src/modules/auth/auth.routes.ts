import {Router} from "express";
import {authMiddleware} from "../../middleware/auth.middleware.js";
import {validateBody} from "../../middleware/validate.middleware.js";
import {getCurrentUser,loginOne,logoutOne,registerOne} from "./auth.controller.js";
import {loginSchema,registerSchema} from "./auth.validation.js";

const router=Router();

router.post("/signup",validateBody(registerSchema),registerOne);
router.post("/register",validateBody(registerSchema),registerOne);
router.post("/login",validateBody(loginSchema),loginOne);
router.post("/logout",authMiddleware,logoutOne);
router.get("/me",authMiddleware,getCurrentUser);

export default router;
