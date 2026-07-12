import User from "../models/User.model.js";
import ApiError from "../utils/ApiError.js";

/**
 * ===========================================================
 * @desc    Create Engineer
 * @route   POST /api/v1/users/engineers
 * @access  Admin
 * ===========================================================
 */
export const createEngineer = async (req, res, next) => {
  try {
    const {
      name,
      email,
      password,
      department
    } = req.body;

    if (!name || !email || !password || !department) {
      throw new ApiError(
        400,
        "Name, email, password and department are required."
      );
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase()
    });

    if (existingUser) {
      throw new ApiError(
        409,
        "Engineer with this email already exists."
      );
    }

    const engineer = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      department,
      role: "engineer"
    });

    res.status(201).json({
      success: true,
      message: "Engineer created successfully.",
      data: {
        _id: engineer._id,
        name: engineer.name,
        email: engineer.email,
        department: engineer.department,
        role: engineer.role,
        createdAt: engineer.createdAt
      }
    });

  } catch (error) {
    next(error);
  }
};


/**
 * ===========================================================
 * @desc    Get All Engineers
 * @route   GET /api/v1/users/engineers
 * @access  Admin
 * ===========================================================
 */
export const getAllEngineers = async (req, res, next) => {
  try {

    const engineers = await User.find(
      {
        role: "engineer"
      },
      "-password"
    ).sort({
      createdAt: -1
    });

    res.status(200).json({
      success: true,
      count: engineers.length,
      data: engineers
    });

  } catch (error) {
    next(error);
  }
};


/**
 * ===========================================================
 * @desc    Get Engineer By ID
 * @route   GET /api/v1/users/engineers/:id
 * @access  Admin
 * ===========================================================
 */
export const getEngineerById = async (req, res, next) => {
  try {

    const engineer = await User.findById(
      req.params.id,
      "-password"
    );

    if (!engineer) {
      throw new ApiError(
        404,
        "Engineer not found."
      );
    }

    res.status(200).json({
      success: true,
      data: engineer
    });

  } catch (error) {
    next(error);
  }
};


/**
 * ===========================================================
 * @desc    Update Engineer
 * @route   PUT /api/v1/users/engineers/:id
 * @access  Admin
 * ===========================================================
 */
export const updateEngineer = async (req, res, next) => {
  try {

    const {
      name,
      email,
      department
    } = req.body;

    const engineer = await User.findById(req.params.id);

    if (!engineer) {
      throw new ApiError(
        404,
        "Engineer not found."
      );
    }

    if (engineer.role !== "engineer") {
      throw new ApiError(
        403,
        "Only engineer accounts can be modified."
      );
    }

    if (email && email !== engineer.email) {

      const duplicate = await User.findOne({
        email: email.toLowerCase(),
        _id: {
          $ne: engineer._id
        }
      });

      if (duplicate) {
        throw new ApiError(
          409,
          "Email already in use."
        );
      }

      engineer.email = email.toLowerCase();
    }

    if (name) {
      engineer.name = name;
    }

    if (department) {
      engineer.department = department;
    }

    await engineer.save();

    res.status(200).json({
      success: true,
      message: "Engineer updated successfully.",
      data: {
        _id: engineer._id,
        name: engineer.name,
        email: engineer.email,
        department: engineer.department,
        role: engineer.role,
        updatedAt: engineer.updatedAt
      }
    });

  } catch (error) {
    next(error);
  }
};


/**
 * ===========================================================
 * @desc    Reset Engineer Password
 * @route   PATCH /api/v1/users/engineers/:id/reset-password
 * @access  Admin
 * ===========================================================
 */
export const resetEngineerPassword = async (
  req,
  res,
  next
) => {
  try {

    const { password } = req.body;

    if (!password) {
      throw new ApiError(
        400,
        "Password is required."
      );
    }

    const engineer = await User.findById(req.params.id);

    if (!engineer) {
      throw new ApiError(
        404,
        "Engineer not found."
      );
    }

    engineer.password = password;

    await engineer.save();

    res.status(200).json({
      success: true,
      message: "Password reset successfully."
    });

  } catch (error) {
    next(error);
  }
};


/**
 * ===========================================================
 * @desc    Delete Engineer
 * @route   DELETE /api/v1/users/engineers/:id
 * @access  Admin
 * ===========================================================
 */
export const deleteEngineer = async (
  req,
  res,
  next
) => {
  try {

    const engineer = await User.findById(req.params.id);

    if (!engineer) {
      throw new ApiError(
        404,
        "Engineer not found."
      );
    }

    if (engineer.role === "admin") {
      throw new ApiError(
        403,
        "Admin account cannot be deleted."
      );
    }

    await engineer.deleteOne();

    res.status(200).json({
      success: true,
      message: "Engineer deleted successfully."
    });

  } catch (error) {
    console.log(error);
    next(error);
}
};