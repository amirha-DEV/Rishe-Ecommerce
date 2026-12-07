import { body, param } from "express-validator";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

// Payment Validator
export const paymentValidator = [
  body("addressId")
    .notEmpty()
    .withMessage("شناسه آدرس الزامی است.")
    .isMongoId()
    .withMessage("شناسه آدرس معتبر نیست."),

  body("code")
    .optional({ nullable: true, checkFalsy: true })
    .isString()
    .withMessage("کد تخفیف باید رشته باشد.")
    .trim()
    .isLength({ min: 1, max: 50 })
    .withMessage("کد تخفیف باید بین 1 تا 50 کاراکتر باشد."),

  handleValidationErrors,
];

// Check Payment Validator
export const checkPaymentValidator = [
  body("orderId")
    .notEmpty()
    .withMessage("شناسه سفارش الزامی است.")
    .isMongoId()
    .withMessage("شناسه سفارش معتبر نیست."),

  handleValidationErrors,
];

// Update Order Validator
export const updateOrderValidator = [
  body("status")
    .optional()
    .isIn([
      "pending",
      "confirmed",
      "processing",
      "shipped",
      "delivered",
      "cancelled",
    ])
    .withMessage("وضعیت سفارش معتبر نیست."),

  body("trackingCode")
    .optional()
    .isString()
    .withMessage("کد رهگیری باید رشته باشد.")
    .trim()
    .isLength({ max: 100 })
    .withMessage("کد رهگیری نمی‌تواند بیشتر از 100 کاراکتر باشد."),

  body("cancellationReason")
    .optional()
    .isString()
    .withMessage("دلیل لغو سفارش باید رشته باشد.")
    .trim()
    .isLength({ max: 500 })
    .withMessage("دلیل لغو سفارش نمی‌تواند بیشتر از 500 کاراکتر باشد."),

  body().custom((value) => {
    const allowedFields = ["status", "trackingCode", "cancellationReason"];

    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error("اطلاعات ارسالی معتبر نیست.");
    }

    const hasAllowedField = allowedFields.some(
      (field) => value[field] !== undefined,
    );

    if (!hasAllowedField) {
      throw new Error("حداقل یکی از فیلدهای قابل ویرایش را ارسال کنید.");
    }

    const invalidFields = Object.keys(value).filter(
      (field) => !allowedFields.includes(field),
    );

    if (invalidFields.length > 0) {
      throw new Error(`فیلدهای غیرمجاز: ${invalidFields.join(", ")}`);
    }

    return true;
  }),

  handleValidationErrors,
];

// Get One Order Validator
export const getOneOrderValidator = [
  param("id")
    .notEmpty()
    .withMessage("شناسه سفارش الزامی است.")
    .isMongoId()
    .withMessage("شناسه سفارش معتبر نیست."),

  handleValidationErrors,
];
