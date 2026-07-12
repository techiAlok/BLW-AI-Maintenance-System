import Ticket from "../models/Ticket.model.js";
import ApiError from "../utils/ApiError.js";
import { analyzeMaintenanceIssue } from "../services/ai.service.js";

/**
 * @desc    Create a new maintenance ticket
 * @route   POST /api/v1/tickets
 * @access  Private
 */
export const createTicket = async (req, res, next) => {
  try {
    const ticketData = { ...req.body };

    // Uploaded Images
    if (req.files && req.files.length > 0) {
      ticketData.images = req.files.map((file) => ({
        path: file.path,
      }));
    }

    console.log("Routing description to Gemini Analytics Engine...");

    const aiAnalysis = await analyzeMaintenanceIssue(
      ticketData.description
    );

    ticketData.category = aiAnalysis.category;
    ticketData.priority = aiAnalysis.priority;
    ticketData.aiCauseAnalysis = aiAnalysis.possibleCause;
    ticketData.aiSolutions = aiAnalysis.recommendedSolution;
    ticketData.aiSummary = aiAnalysis.maintenanceSummary;

    const ticket = await Ticket.create(ticketData);

    return res.status(201).json({
      success: true,
      message: "Maintenance request registered successfully.",
      data: ticket,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

/**
 * @desc    Get all tickets
 * @route   GET /api/v1/tickets
 * @access  Private
 */
export const getTickets = async (req, res, next) => {
  try {
    const { status, priority, department, search } = req.query;

    const queryConditions = {};

    // Engineers can see their own tickets + unassigned tickets
    if (req.user.role === "engineer") {
      queryConditions.$or = [
        { assignedEngineer: req.user._id },
        { assignedEngineer: null },
      ];
    }

    if (status) {
      queryConditions.status = status;
    }

    if (priority) {
      queryConditions.priority = priority;
    }

    if (department) {
      queryConditions.department = department;
    }

    if (search && search.trim() !== "") {
      queryConditions.$and = [
        {
          $or: [
            {
              ticketId: {
                $regex: search,
                $options: "i",
              },
            },
            {
              title: {
                $regex: search,
                $options: "i",
              },
            },
            {
              machineId: {
                $regex: search,
                $options: "i",
              },
            },
            {
              machineName: {
                $regex: search,
                $options: "i",
              },
            },
          ],
        },
      ];
    }

    const tickets = await Ticket.find(queryConditions)
      .populate(
        "assignedEngineer",
        "name email department role"
      )
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tickets.length,
      data: tickets,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};
/**
 * @desc    Get single ticket by ID
 * @route   GET /api/v1/tickets/:id
 * @access  Private
 */
export const getTicketById = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate("assignedEngineer", "name email department role");

    if (!ticket) {
      throw new ApiError(404, "Ticket not found.");
    }

    // Engineers can view:
    // 1. Tickets assigned to them
    // 2. Tickets not assigned yet
    if (
      req.user.role === "engineer" &&
      ticket.assignedEngineer &&
      ticket.assignedEngineer._id.toString() !== req.user._id.toString()
    ) {
      throw new ApiError(
        403,
        "Access denied. This ticket is assigned to another engineer."
      );
    }

    return res.status(200).json({
      success: true,
      data: ticket,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

/**
 * @desc    Update Ticket
 * @route   PUT /api/v1/tickets/:id
 * @access  Private
 */
export const updateTicket = async (req, res, next) => {
  try {
    let ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      throw new ApiError(404, "Ticket not found.");
    }

    if (
      req.user.role === "engineer" &&
      ticket.assignedEngineer &&
      ticket.assignedEngineer.toString() !== req.user._id.toString()
    ) {
      throw new ApiError(
        403,
        "Access denied. This ticket belongs to another engineer."
      );
    }

    const updateFields = { ...req.body };

    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((file) => ({
        path: file.path,
      }));

      updateFields.images = [...ticket.images, ...newImages];
    }

    ticket = await Ticket.findByIdAndUpdate(
      req.params.id,
      updateFields,
      {
        new: true,
        runValidators: true,
      }
    ).populate(
      "assignedEngineer",
      "name email department role"
    );

    return res.status(200).json({
      success: true,
      message: "Ticket updated successfully.",
      data: ticket,
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};

/**
 * @desc    Delete Ticket
 * @route   DELETE /api/v1/tickets/:id
 * @access  Private (Admin)
 */
export const deleteTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      throw new ApiError(404, "Ticket not found.");
    }

    await ticket.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Ticket deleted successfully.",
    });
  } catch (error) {
    console.error(error);
    next(error);
  }
};
/**
 * @desc    Dashboard Metrics
 * @route   GET /api/v1/tickets/metrics
 * @access  Private (Admin / Engineer)
 */
export const getDashboardMetrics = async (req, res, next) => {
  try {
    const filters = {};

    // Engineers can see their assigned tickets
    // plus tickets waiting to be assigned.
    if (req.user.role === "engineer") {
      filters.$or = [
        { assignedEngineer: req.user._id },
        { assignedEngineer: null }
      ];
    }

    // ================================
    // Summary Statistics
    // ================================
    const summaryStats = await Ticket.aggregate([
      { $match: filters },
      {
        $group: {
          _id: null,
          total: { $sum: 1 },

          open: {
            $sum: {
              $cond: [{ $eq: ["$status", "Open"] }, 1, 0]
            }
          },

          inProgress: {
            $sum: {
              $cond: [{ $eq: ["$status", "In_Progress"] }, 1, 0]
            }
          },

          resolved: {
            $sum: {
              $cond: [{ $eq: ["$status", "Resolved"] }, 1, 0]
            }
          },

          closed: {
            $sum: {
              $cond: [{ $eq: ["$status", "Closed"] }, 1, 0]
            }
          },

          highPriority: {
            $sum: {
              $cond: [{ $eq: ["$priority", "High"] }, 1, 0]
            }
          }
        }
      }
    ]);

    // ================================
    // Status Distribution
    // ================================
    const statusDistribution = await Ticket.aggregate([
      { $match: filters },
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ]);

    // ================================
    // Priority Distribution
    // ================================
    const priorityDistribution = await Ticket.aggregate([
      { $match: filters },
      {
        $group: {
          _id: "$priority",
          count: { $sum: 1 }
        }
      }
    ]);

    // ================================
    // Department Distribution
    // ================================
    const departmentDistribution = await Ticket.aggregate([
      { $match: filters },
      {
        $group: {
          _id: "$department",
          count: { $sum: 1 }
        }
      }
    ]);

    // ================================
    // Monthly Timeline
    // ================================
    const timelineAnalysis = await Ticket.aggregate([
      { $match: filters },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m",
              date: "$createdAt"
            }
          },
          tickets: {
            $sum: 1
          }
        }
      },
      {
        $sort: {
          _id: 1
        }
      },
      {
        $limit: 12
      }
    ]);

    const totals = summaryStats[0] || {
      total: 0,
      open: 0,
      inProgress: 0,
      resolved: 0,
      closed: 0,
      highPriority: 0
    };

    return res.status(200).json({
      success: true,
      data: {
        totals,

        distribution: statusDistribution.map((item) => ({
          name: item._id || "Unknown",
          value: item.count
        })),

        priorityDistribution: priorityDistribution.map((item) => ({
          name: item._id || "Unknown",
          value: item.count
        })),

        departmentDistribution: departmentDistribution.map((item) => ({
          name: item._id || "Unknown",
          value: item.count
        })),

        timeline: timelineAnalysis.map((item) => ({
          month: item._id,
          tickets: item.tickets
        }))
      }
    });

  } catch (error) {
    console.error(error);
    next(error);
  }
};