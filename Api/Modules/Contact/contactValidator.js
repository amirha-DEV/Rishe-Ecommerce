import { body, param, query } from "express-validator";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

// Validate Contact ID
export const validateContactId = [
  param("id").isMongoId().withMessage("Invalid contact ID"),

  handleValidationErrors,
];

// Validate Create Contact
export const createContactValidator = [
  body("fullName").isObject().withMessage("Full name must be an object"),

  body("fullName.fa")
    .trim()
    .notEmpty()
    .withMessage("Persian full name is required")
    .isLength({ max: 100 })
    .withMessage("Persian full name cannot exceed 100 characters"),

  body("fullName.en")
    .trim()
    .notEmpty()
    .withMessage("English full name is required")
    .isLength({ max: 100 })
    .withMessage("English full name cannot exceed 100 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email address")
    .normalizeEmail()
    .isLength({ max: 150 })
    .withMessage("Email cannot exceed 150 characters"),

  body("phone")
    .optional({ values: "falsy" })
    .trim()
    .matches(/^09\d{9}$/)
    .withMessage("Invalid phone number"),

  body("subject")
    .trim()
    .notEmpty()
    .withMessage("Subject is required")
    .isLength({ max: 150 })
    .withMessage("Subject cannot exceed 150 characters"),

  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required")
    .isLength({ max: 3000 })
    .withMessage("Message cannot exceed 3000 characters"),

  handleValidationErrors,
];

// Validate Get All Contacts
export const getAllContactsValidator = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),

  query("status")
    .optional()
    .isIn(["pending", "answered", "closed"])
    .withMessage("Invalid contact status"),

  handleValidationErrors,
];

// Validate Reply
export const replyContactValidator = [
  body("reply")
    .trim()
    .notEmpty()
    .withMessage("Reply is required")
    .isLength({ max: 3000 })
    .withMessage("Reply cannot exceed 3000 characters"),

  handleValidationErrors,
];

// Validate Update Status
export const updateContactValidator = [
  body("status")
    .notEmpty()
    .withMessage("Status is required")
    .isIn(["pending", "answered", "closed"])
    .withMessage("Invalid contact status"),

  handleValidationErrors,
];
