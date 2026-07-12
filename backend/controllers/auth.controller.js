import User from "../models/User.model.js";
import ApiError from "../utils/ApiError.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: 24 * 60 * 60 * 1000 // 1 day
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    console.log("Email received:", email);
    console.log("Password received:", password);

    const user = await User.findOne({ email }).select("+password");

    console.log("User found:", !!user);

    if (user) {
      console.log("DB Email:", user.email);
      console.log("Stored Hash:", user.password);

      const match = await user.comparePassword(password);
      console.log("Password Match:", match);

      if (!match) {
        throw new ApiError(401, "Invalid email credentials or password match");
      }
    } else {
      throw new ApiError(401, "User not found");
    }

    const token = user.generateAuthToken();

    res.cookie("token", token, cookieOptions);

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (req, res, next) => {
  try {
    res.clearCookie("token", { ...cookieOptions, maxAge: 0 });
    res.status(200).json({ success: true, message: "Logged out clean successfully" });
  } catch (error) {
    next(error);
  }
};

export const getMe = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        department: req.user.department
      }
    });
  } catch (error) {
    next(error);
  }
};

// Admin only registration for creating operational engineers
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role, department } = req.body;
    const userExists = await User.findOne({ email });

    if (userExists) {
      throw new ApiError(400, "A registered account already maps to this email profile");
    }

    const user = await User.create({ name, email, password, role, department });
    res.status(201).json({
      success: true,
      message: "Staff profile registered successfully into core databases",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        department: user.department
      }
    });
  } catch (error) {
    next(error);
  }
};