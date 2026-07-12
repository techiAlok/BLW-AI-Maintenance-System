import mongoose from "mongoose";

const reportSchema = new mongoose.Schema(
  {
    reportType: {
      type: String,
      enum: ["Daily", "Weekly", "Monthly"],
      required: true
    },
    format: {
      type: String,
      enum: ["PDF", "EXCEL"],
      required: true
    },
    generatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    filePath: {
      type: String,
      required: true
    },
    metaSummary: {
      totalTicketsCount: Number,
      unresolvedBottlenecks: Number
    }
  },
  { timestamps: true }
);

const Report = mongoose.model("Report", reportSchema);
export default Report;