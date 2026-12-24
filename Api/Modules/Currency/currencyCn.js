import { catchAsync, HandleERROR } from "vanta-api";

import { getUsdRate, refreshUsdRate } from "./currencyService.js";

// Get Current USD Rate
export const getCurrentRate = catchAsync(async (req, res, next) => {
  const currency = await getUsdRate();

  if (!currency) {
    return next(new HandleERROR("USD exchange rate is not available.", 503));
  }

  res.status(200).json({
    success: true,
    data: currency,
  });
});

// Refresh USD Rate (Admin)
export const refreshRate = catchAsync(async (req, res, next) => {
  const currency = await refreshUsdRate();

  res.status(200).json({
    success: true,
    message: "USD exchange rate updated successfully.",
    data: currency,
  });
});
