
import { body } from "express-validator";
import { handleValidationErrors } from "../../Utils/handleValidationError.js";

export const addItemValidator = [
  body("productId")
    .notEmpty()
    .withMessage("شناسه محصول الزامی است.")
    .isMongoId()
    .withMessage("شناسه محصول معتبر نیست."),

  body("productVariantId")
    .notEmpty()
    .withMessage("شناسه تنوع محصول الزامی است.")
    .isMongoId()
    .withMessage("شناسه تنوع محصول معتبر نیست."),

  handleValidationErrors,
];

export const removeItemValidator = [
  body("productVariantId")
    .notEmpty()
    .withMessage("شناسه تنوع محصول الزامی است.")
    .isMongoId()
    .withMessage("شناسه تنوع محصول معتبر نیست."),

  handleValidationErrors,
];
