import { query, validationResult } from "express-validator";

import { HandleERROR } from "vanta-api";

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return next(
      new HandleERROR(
        errors
          .array()
          .map((error) => error.msg)
          .join(", "),
        400,
      ),
    );
  }

  next();
};

// Validate Currency Query
export const validateCurrencyQuery = [
  query("currencyCode")
    .optional()
    .trim()
    .toUpperCase()
    .equals("USD")
    .withMessage("Only USD currency is supported."),

  handleValidationErrors,
];
