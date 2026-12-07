import { body, param } from "express-validator";

// ==================== Shipping Method ====================

// Create Shipping Method
export const createMethodValidator = [
  body("title").trim().notEmpty().withMessage("عنوان روش ارسال الزامی است."),

  body("description")
    .optional()
    .isString()
    .withMessage("توضیحات باید رشته باشد."),

  body("cost")
    .notEmpty()
    .withMessage("هزینه ارسال الزامی است.")
    .isFloat({ min: 0 })
    .withMessage("هزینه ارسال باید عددی بزرگتر یا مساوی صفر باشد."),

  body("estimatedDays")
    .notEmpty()
    .withMessage("مدت زمان ارسال الزامی است.")
    .isInt({ min: 1 })
    .withMessage("مدت زمان ارسال باید حداقل یک روز باشد."),

  body("isActive")
    .optional()
    .isBoolean()
    .withMessage("وضعیت فعال بودن باید Boolean باشد."),
];

// Update Shipping Method
export const updateMethodValidator = [
  param("id").isMongoId().withMessage("شناسه روش ارسال معتبر نیست."),

  body("title").optional().trim().notEmpty(),

  body("description").optional().isString(),

  body("cost").optional().isFloat({ min: 0 }),

  body("estimatedDays").optional().isInt({ min: 1 }),

  body("isActive").optional().isBoolean(),
];

// ==================== Shipping ====================

// Create Shipping
export const createShippingValidator = [
  body("orderId")
    .notEmpty()
    .withMessage("شناسه سفارش الزامی است.")
    .isMongoId()
    .withMessage("شناسه سفارش معتبر نیست."),

  body("shippingMethodId")
    .notEmpty()
    .withMessage("شناسه روش ارسال الزامی است.")
    .isMongoId()
    .withMessage("شناسه روش ارسال معتبر نیست."),
];

// Update Shipping
export const updateShippingValidator = [
  param("id").isMongoId().withMessage("شناسه مرسوله معتبر نیست."),

  body("status")
    .optional()
    .isIn(["pending", "processing", "shipped", "delivered", "returned"])
    .withMessage("وضعیت مرسوله معتبر نیست."),

  body("trackingCode")
    .optional()
    .isString()
    .withMessage("کد رهگیری باید رشته باشد."),

  body("shippedAt")
    .optional({ nullable: true })
    .isISO8601()
    .withMessage("تاریخ ارسال معتبر نیست."),

  body("deliveredAt")
    .optional({ nullable: true })
    .isISO8601()
    .withMessage("تاریخ تحویل معتبر نیست."),
];

// ==================== IDs ====================

export const shippingIdValidator = [
  param("id").isMongoId().withMessage("شناسه مرسوله معتبر نیست."),
];

export const shippingMethodIdValidator = [
  param("id").isMongoId().withMessage("شناسه روش ارسال معتبر نیست."),
];
