import { body, param } from "express-validator";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

// Create Conversation
export const createConversationValidator = [
  body("subject")
    .trim()
    .notEmpty()
    .withMessage("موضوع مکالمه الزامی است")
    .isLength({ max: 150 })
    .withMessage("موضوع مکالمه نمی‌تواند بیشتر از 150 کاراکتر باشد"),

  handleValidationErrors,
];

// Conversation ID
export const conversationIdValidator = [
  param("id").isMongoId().withMessage("شناسه مکالمه معتبر نیست"),

  handleValidationErrors,
];

// Assign Conversation
export const assignConversationValidator = [
  param("id").isMongoId().withMessage("شناسه مکالمه معتبر نیست"),

  body("assignedTo")
    .notEmpty()
    .withMessage("شناسه ادمین الزامی است")
    .isMongoId()
    .withMessage("شناسه ادمین معتبر نیست"),

  handleValidationErrors,
];
