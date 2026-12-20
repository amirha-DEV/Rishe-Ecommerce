import { body, param } from "express-validator";
import { isValidObjectId } from "mongoose";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

export const messageConversationIdValidator = [
  param("conversationId")
    .custom((value) => isValidObjectId(value))
    .withMessage("Invalid conversation ID"),

  handleValidationErrors,
];

export const createMessageValidator = [
  param("conversationId")
    .custom((value) => isValidObjectId(value))
    .withMessage("Invalid conversation ID"),

  body("content")
    .optional()
    .isString()
    .withMessage("Content must be a string")
    .trim(),

  body("attachments")
    .optional()
    .isArray({ max: 10 })
    .withMessage("Attachments must be an array with maximum 10 files"),

  body("attachments.*").custom((file) => {
    if (
      !file ||
      typeof file !== "object" ||
      !file.url ||
      typeof file.url !== "string" ||
      !file.fileName ||
      typeof file.fileName !== "string" ||
      !file.fileType ||
      typeof file.fileType !== "string" ||
      typeof file.fileSize !== "number" ||
      file.fileSize < 0
    ) {
      throw new Error("Invalid attachment data");
    }

    return true;
  }),

  handleValidationErrors,
];
