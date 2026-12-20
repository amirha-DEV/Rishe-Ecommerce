import { param, query } from "express-validator";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

// Validate Notification ID
export const validateNotificationId = [
  param("id").isMongoId().withMessage("Invalid notification ID"),

  handleValidationErrors,
];

// Validate Get All Notifications Query
export const validateGetAllNotifications = [
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage("Page must be a positive integer"),

  query("limit")
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage("Limit must be between 1 and 100"),

  handleValidationErrors,
];
