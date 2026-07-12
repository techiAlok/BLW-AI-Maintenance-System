import { Router } from "express";
import { protect, authorize } from "../middleware/auth.middleware.js";
import {
    createEngineer,
    getAllEngineers,
    getEngineerById,
    updateEngineer,
    deleteEngineer,
    resetEngineerPassword
} from "../controllers/user.controller.js";
import { registerUser } from "../controllers/auth.controller.js";
import { createEngineerValidator } from "../validators/auth.validator.js";
import { validate } from "../middleware/validate.middleware.js";

const router = Router();

// Secure all personnel configurations behind Admin clearances exclusively
router.use(protect);
router.use(authorize("admin"));

router.route("/engineers")
    .get(getAllEngineers)
    .post(
        createEngineerValidator,
        validate,
        createEngineer
    );

router.route("/engineers/:id")
    .get(getEngineerById)
    .put(updateEngineer)
    .delete(deleteEngineer);

router.patch(
    "/engineers/:id/reset-password",
    resetEngineerPassword
);

export default router;