import { body } from "express-validator";

export const loginValidator = [
  body("email").isEmail().withMessage("Please provide a valid email address").normalizeEmail(),
  body("password").notEmpty().withMessage("Password field cannot be empty")
];

export const createEngineerValidator = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Please provide a valid email address").normalizeEmail(),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters long"),
  body("department").trim().notEmpty().withMessage("Department is required"),
  body("role").optional().isIn(["admin", "engineer"]).withMessage("Invalid system assignment role")
];