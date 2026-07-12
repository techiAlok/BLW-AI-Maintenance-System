import { spawn } from "child_process";
import Ticket from "../models/Ticket.model.js";
import Report from "../models/Report.model.js";
import ApiError from "../utils/ApiError.js";
//   // Executed via system script layer bindings
import path from "path";
import fs from "fs";

// Mock triggering binding configurations mapping to real file generators
export const generateReportBinary = async (req, res, next) => {
  try {
    const { type, format } = req.query; // Daily, Weekly, Monthly | PDF, EXCEL
    if (!type || !format) {
      throw new ApiError(400, "Missing parameters: report 'type' and 'format' layout variables required.");
    }

    // Pipeline query parameters to capture data snapshots based on requested interval
    const dateLimit = new Date();
    if (type === "Daily") dateLimit.setDate(dateLimit.getDate() - 1);
    else if (type === "Weekly") dateLimit.setDate(dateLimit.getDate() - 7);
    else if (type === "Monthly") dateLimit.setMonth(dateLimit.getMonth() - 1);

    const ticketsSnapshot = await Ticket.find({ createdAt: { $gte: dateLimit } });

    console.log("Type:", type);
    console.log("Format:", format);
    console.log("Tickets Found:", ticketsSnapshot.length);

    const targetFileName = `blw_maintenance_report.${format.toLowerCase() === "pdf" ? "pdf" : "xlsx"}`;
    const generatedFilePath = path.join( process.cwd(), "..","output",targetFileName );

    console.log("Looking for:");
    console.log(generatedFilePath);
    console.log("Exists:", fs.existsSync(generatedFilePath));

    if (!fs.existsSync(generatedFilePath)) {
      throw new ApiError(500, "System export worker artifact missing from storage pool.");
    }

    // Save metadata tracking log entry into database collections
    await Report.create({
      reportType: type,
      format: format.toUpperCase(),
      generatedBy: req.user._id,
      filePath: `output/${targetFileName}`,
      metaSummary: {
        totalTicketsCount: ticketsSnapshot.length,
        unresolvedBottlenecks: ticketsSnapshot.filter(t => t.status === "Open").length
      }
    });

    res.setHeader("Content-Disposition", `attachment; filename=${targetFileName}`);
    res.setHeader("Content-Type", format.toUpperCase() === "PDF" ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    
    return res.sendFile(generatedFilePath);
  } catch (error) {
    next(error);
  }
};

export const getReportsHistory = async (req, res, next) => {
  try {
    const reports = await Report.find()
      .populate("generatedBy", "name email role")
      .sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: reports });
  } catch (error) {
    console.log("============= REPORT ERROR =============");
    console.error(error);
    console.log("========================================");
    next(error);
}
};