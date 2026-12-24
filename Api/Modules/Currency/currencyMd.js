import mongoose from "mongoose";

const currencySchema = new mongoose.Schema(
  {
    provider: {
      type: String,
      required: true,
      default: "nerkhara",
      enum: ["nerkhara"],
    },

    currencyCode: {
      type: String,
      required: true,
      default: "USD",
      uppercase: true,
      trim: true,
    },

    rateToman: {
      type: Number,
      required: [true, "نرخ ارز الزامی است."],
      min: [0.01, "نرخ ارز باید بیشتر از صفر باشد."],
    },

    rateUnit: {
      type: String,
      required: true,
      enum: ["IRT"],
      default: "IRT",
    },

    sourceUpdatedAt: {
      type: Date,
      required: true,
    },

    fetchedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },

    isStale: {
      type: Boolean,
      default: false,
    },

    sourceUrl: {
      type: String,
      default: "https://nerkhara.com/",
    },

    apiUrl: {
      type: String,
      default: "https://nerkhara.com/api/v1/latest/usd.json",
    },
  },
  {
    timestamps: true,
  },
);

currencySchema.index({ provider: 1, currencyCode: 1 }, { unique: true });

const Currency = mongoose.model("Currency", currencySchema);

export default Currency;
