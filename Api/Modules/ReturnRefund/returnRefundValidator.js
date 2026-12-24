import { body, param, query } from "express-validator";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";


const validStatuses = [
  "pending",
  "approved",
  "rejected",
  "received",
  "refunded",
  "cancelled",
];

export const createReturnRefundValidator = [
  body("orderId")
    .notEmpty()
    .withMessage("Order ID is required")
    .isMongoId()
    .withMessage("Invalid order ID"),

  body("items")
    .isArray({ min: 1 })
    .withMessage("At least one product is required"),

  body("items.*.productVariantId")
    .notEmpty()
    .withMessage("Product variant ID is required")
    .isMongoId()
    .withMessage("Invalid product variant ID"),

  body("items.*.quantity")
    .isInt({ min: 1 })
    .withMessage("Quantity must be a positive integer"),

  body("reason")
    .trim()
    .notEmpty()
    .withMessage("Reason is required")
    .isLength({ max: 500 })
    .withMessage("Reason cannot exceed 500 characters"),

  body("description")
    .optional()
    .isString()
    .isLength({ max: 2000 })
    .withMessage("Description cannot exceed 2000 characters"),

  body("images")
    .optional()
    .isArray({ max: 10 })
    .withMessage("Maximum 10 images are allowed"),

  body("images.*")
    .optional()
    .isString()
    .withMessage("Each image must be a string"),

  handleValidationErrors,
];

export const returnRefundIdValidator = [
  param("id").isMongoId().withMessage("Invalid return request ID"),

  handleValidationErrors,
];

export const getMyRequestsValidator = [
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
    .isIn(validStatuses)
    .withMessage("Invalid request status"),

  handleValidationErrors,
];

export const getAllAdminValidator = [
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
    .isIn(validStatuses)
    .withMessage("Invalid request status"),

  query("orderId").optional().isMongoId().withMessage("Invalid order ID"),

  query("userId").optional().isMongoId().withMessage("Invalid user ID"),

  handleValidationErrors,
];

export const reviewReturnRefundValidator = [
  param("id").isMongoId().withMessage("Invalid return request ID"),

  body("status")
    .notEmpty()
    .withMessage("Status is required")
    .isIn(["approved", "rejected"])
    .withMessage("Status must be approved or rejected"),

  body("approvedRefundAmount")
    .if(body("status").equals("approved"))
    .notEmpty()
    .withMessage("Approved refund amount is required")
    .isFloat({ min: 0.01 })
    .withMessage("Approved refund amount must be greater than zero"),

  body("adminNote")
    .optional()
    .isString()
    .isLength({ max: 2000 })
    .withMessage("Admin note cannot exceed 2000 characters"),

  handleValidationErrors,
];
