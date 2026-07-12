import { Router } from "express";
import { login, logout, getMe, registerUser } from "../controllers/auth.controller.js";
import { protect, authorize } from "../middleware/auth.middleware.js";
import { loginValidator, createEngineerValidator } from "../validators/auth.validator.js";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();

router.post("/login", loginValidator, validate, login);
router.post("/logout", logout);
router.get("/me", protect, getMe);

// Management route for seeding/creating staff profiles by admins
router.post("/register-staff", protect, authorize("admin"), createEngineerValidator, validate, registerUser);

export default router;