
import { Router } from "express";
import { register, login, profile, forgotPassword, resetPassword } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { apiLimiter } from "../middleware/rateLimiter.js";

const router = Router();

router.post("/register", apiLimiter, register);
router.post("/login", apiLimiter, login);
router.get("/profile", requireAuth(), profile);
router.post("/forgot-password", apiLimiter, forgotPassword);
router.post("/reset-password", apiLimiter, resetPassword);

export default router;
