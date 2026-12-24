import mongoose from "mongoose";

const returnRefundItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    productVariantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProductVariant",
      required: true,
    },

    productTitle: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    productImages: {
      type: [String],
      default: [],
    },

    quantity: {
      type: Number,
      required: true,
      min: [1, "تعداد باید حداقل یک باشد"],
      validate: {
        validator: Number.isInteger,
        message: "تعداد باید عدد صحیح باشد",
      },
    },

    unitPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { _id: false },
);

const returnRefundSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true,
    },

    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
      default: null,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    items: {
      type: [returnRefundItemSchema],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: "درخواست باید حداقل شامل یک محصول باشد",
      },
    },

    reason: {
      type: String,
      required: true,
      trim: true,
      maxlength: [500, "دلیل درخواست نمی‌تواند بیشتر از 500 کاراکتر باشد"],
    },

    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: [2000, "توضیحات نمی‌تواند بیشتر از 2000 کاراکتر باشد"],
    },

    images: {
      type: [String],
      default: [],
    },

    requestedRefundAmount: {
      type: Number,
      required: true,
      min: 0,
    },

    approvedRefundAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "approved",
        "rejected",
        "received",
        "refunded",
        "cancelled",
      ],
      default: "pending",
    },

    adminNote: {
      type: String,
      trim: true,
      default: "",
    },

    processedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    processedAt: {
      type: Date,
      default: null,
    },

    refundedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

returnRefundSchema.index({ userId: 1, createdAt: -1 });
returnRefundSchema.index({ status: 1, createdAt: -1 });

const ReturnRefund = mongoose.model("ReturnRefund", returnRefundSchema);

export default ReturnRefund;
