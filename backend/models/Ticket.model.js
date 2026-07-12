import mongoose from "mongoose";
import Counter from "./Counter.model.js";

const ticketSchema = new mongoose.Schema(
  {
    ticketId: {
      type: String,
      unique: true
    },
    title: {
      type: String,
      required: [true, "Ticket title specification required"],
      trim: true
    },
    description: {
      type: String,
      required: [true, "Diagnostic issue description required"]
    },
    machineName: {
      type: String,
      required: [true, "Target locomotive shop machine name required"]
    },
    machineId: {
      type: String,
      required: [true, "Machine hardware serial indicator code required"],
      trim: true
    },
    department: {
      type: String,
      required: [true, "Associated shop floor structural department required"]
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium"
    },
    category: {
      type: String,
      enum: ["Electrical", "Mechanical", "Hydraulic", "Software", "Safety", "Unassigned"],
      default: "Unassigned"
    },
    assignedEngineer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },
    status: {
      type: String,
      enum: ["Open", "In_Progress", "Resolved", "Closed"],
      default: "Open"
    },
    images: [
      {
        path: { type: String, required: true },
        uploadedAt: { type: Date, default: Date.now }
      }
    ],
    aiSummary: { type: String, default: "" },
    aiCauseAnalysis: { type: String, default: "" },
    aiSolutions: { type: String, default: "" }
  },
  { timestamps: true }
);

// Atomic auto-incremental Ticket ID lifecycle middleware hook
ticketSchema.pre("save", async function (next) {
  if (!this.isNew) return next();

  try {
    const currentYear = new Date().getFullYear();
    const counter = await Counter.findOneAndUpdate(
      { id: "blw_ticket_sequence" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );

    const paddedSequence = String(counter.seq).padStart(4, "0");
    this.ticketId = `BLW-${currentYear}-${paddedSequence}`;
    next();
  } catch (error) {
    next(error);
  }
});

const Ticket = mongoose.model("Ticket", ticketSchema);
export default Ticket;