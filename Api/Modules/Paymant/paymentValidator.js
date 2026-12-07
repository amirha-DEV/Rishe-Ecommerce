import { param } from "express-validator";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

// Validate Payment ID
export const paymentIdValidator = [
  param("id").isMongoId().withMessage("شناسه پرداخت معتبر نیست."),
  handleValidationErrors,
];

// Validate Order ID
export const orderPaymentsValidator = [
  param("orderId").isMongoId().withMessage("شناسه سفارش معتبر نیست."),
  handleValidationErrors,
];
