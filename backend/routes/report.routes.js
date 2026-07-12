import { Router } from "express";
import { protect, authorize } from "../middleware/auth.middleware.js";
import { generateReportBinary, getReportsHistory } from "../controllers/report.controller.js";

const router = Router();

router.use(protect);

router.get("/export", (req, res, next) => {
    console.log("==== REPORT EXPORT ROUTE HIT ====");
    next();
}, generateReportBinary);

router.get("/history", authorize("admin"), getReportsHistory);

export default router;