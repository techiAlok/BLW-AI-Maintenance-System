import { Router } from "express";
import { protect, authorize } from "../middleware/auth.middleware.js";
import { uploadFiles } from "../config/multer.js";
import {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  getDashboardMetrics
} from "../controllers/ticket.controller.js";

const router = Router();

router.use(protect); // Route Guarding Authentication Layer

router.get("/metrics", getDashboardMetrics);

router.route("/")
  .get(getTickets)
  .post(uploadFiles.array("attachments", 5), createTicket);

router.route("/:id")
  .get(getTicketById)
  .put(uploadFiles.array("attachments", 5), updateTicket)
  .delete(authorize("admin"), deleteTicket);

export default router;