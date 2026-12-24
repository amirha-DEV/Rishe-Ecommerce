import { HandleERROR } from "vanta-api";
import Currency from "./currencyMd.js";

const API_URL = "https://nerkhara.com/api/v1/latest/usd.json";

const PROVIDER = "nerkhara";

// Get USD Rate From Database
export const getUsdRate = async () => {
  return await Currency.findOne({
    provider: PROVIDER,
    currencyCode: "USD",
  }).lean();
};

// Refresh USD Rate From NerkhAra
export const refreshUsdRate = async () => {
  try {
    const response = await fetch(API_URL, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      throw new Error(`NerkhAra API returned status ${response.status}`);
    }

    const result = await response.json();

    const item = result?.item;

    if (
      result?.api !== "nerkhara/v1" ||
      item?.id !== "usd" ||
      item?.unit !== "IRT" ||
      !Number.isFinite(item?.price) ||
      item.price <= 0 ||
      typeof item?.updated_utc !== "string" ||
      typeof item?.stale !== "boolean"
    ) {
      throw new Error("Invalid NerkhAra API response.");
    }

    const sourceUpdatedAt = new Date(item.updated_utc);

    if (Number.isNaN(sourceUpdatedAt.getTime())) {
      throw new Error("Invalid exchange rate update date.");
    }

    if (sourceUpdatedAt.getTime() > Date.now() + 60000) {
      throw new Error("Exchange rate update date is in the future.");
    }

    // Reject stale data
    if (item.stale) {
      throw new Error("NerkhAra returned stale exchange rate.");
    }

    // Reject data older than 6 hours
    const age = Date.now() - sourceUpdatedAt.getTime();

    if (age > 6 * 60 * 60 * 1000) {
      throw new Error("Exchange rate data is too old.");
    }

    const currency = await Currency.findOneAndUpdate(
      {
        provider: PROVIDER,
        currencyCode: "USD",
      },
      {
        $set: {
          provider: PROVIDER,
          currencyCode: "USD",
          rateToman: item.price,
          rateUnit: "IRT",
          sourceUpdatedAt,
          fetchedAt: new Date(),
          isStale: false,
          sourceUrl: "https://nerkhara.com/",
          apiUrl: API_URL,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );

    return currency;
  } catch (error) {
    console.error("Currency refresh error:", error.message);

    throw new HandleERROR("Unable to refresh USD exchange rate.", 503);
  }
};
