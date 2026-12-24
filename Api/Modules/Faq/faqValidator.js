import { body, param, query } from "express-validator";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

// Validate FAQ ID
export const validateFaqId = [
  param("id").isMongoId().withMessage("Invalid FAQ ID"),

  handleValidationErrors,
];

// Validate Create FAQ
export const createFaqValidator = [
  body("question").isObject().withMessage("Question must be an object"),

  body("question.fa")
    .trim()
    .notEmpty()
    .withMessage("Persian question is required"),

  body("question.en")
    .trim()
    .notEmpty()
    .withMessage("English question is required"),

  body("answer").isObject().withMessage("Answer must be an object"),

  body("answer.fa").trim().notEmpty().withMessage("Persian answer is required"),

  body("answer.en").trim().notEmpty().withMessage("English answer is required"),

  body("category").isObject().withMessage("Category must be an object"),

  body("category.fa")
    .trim()
    .notEmpty()
    .withMessage("Persian category is required"),

  body("category.en")
    .trim()
    .notEmpty()
    .withMessage("English category is required"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),

  body("order")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Order must be a non-negative integer"),

  handleValidationErrors,
];

// Validate Update FAQ
export const updateFaqValidator = [
  body("question")
    .optional()
    .isObject()
    .withMessage("Question must be an object"),

  body("question.fa")
    .if(body("question").exists())
    .trim()
    .notEmpty()
    .withMessage("Persian question is required"),

  body("question.en")
    .if(body("question").exists())
    .trim()
    .notEmpty()
    .withMessage("English question is required"),

  body("answer").optional().isObject().withMessage("Answer must be an object"),

  body("answer.fa")
    .if(body("answer").exists())
    .trim()
    .notEmpty()
    .withMessage("Persian answer is required"),

  body("answer.en")
    .if(body("answer").exists())
    .trim()
    .notEmpty()
    .withMessage("English answer is required"),

  body("category")
    .optional()
    .isObject()
    .withMessage("Category must be an object"),

  body("category.fa")
    .if(body("category").exists())
    .trim()
    .notEmpty()
    .withMessage("Persian category is required"),

  body("category.en")
    .if(body("category").exists())
    .trim()
    .notEmpty()
    .withMessage("English category is required"),

  body("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),

  body("order")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Order must be a non-negative integer"),

  body()
    .custom((value) => Object.keys(value).length > 0)
    .withMessage("At least one field must be provided"),

  handleValidationErrors,
];

// Validate Get All FAQs
export const getAllFaqsValidator = [
  query("category")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Category cannot be empty"),

  handleValidationErrors,
];

// Validate Get All FAQs For Admin
export const getAllAdminFaqsValidator = [
  query("category")
    .optional()
    .trim()
    .notEmpty()
    .withMessage("Category cannot be empty"),

  query("isPublished")
    .optional()
    .isBoolean()
    .withMessage("isPublished must be a boolean"),

  handleValidationErrors,
];
