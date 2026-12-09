import mongoose from "mongoose";
import { localizedSchema, optionalLocalizedSchema } from "../../Utils/Schemas/localizedSchema.js";

const shippingMethodSchema = new mongoose.Schema(
  {
    title: {
      type: localizedSchema,
      required: true,
      trim: true,
    },
    description: {
      type: optionalLocalizedSchema,
      default: "",
      trim: true,
    },
    cost: {
      type: Number,
      required: true,
      min: 0,
    },
    estimatedDays: {
      type: Number,
      required: true,
      min: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

const shippingSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      unique: true,
    },
    shippingMethodId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ShippingMethod",
      required: true,
    },
    trackingCode: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "returned"],
      default: "pending",
    },
    shippedAt: {
      type: Date,
      default: null,
    },
    deliveredAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true },
);

export const ShippingMethod = mongoose.model(
  "ShippingMethod",
  shippingMethodSchema,
);

export const Shipping = mongoose.model("Shipping", shippingSchema);
