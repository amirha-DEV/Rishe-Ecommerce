import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: [true, "سفارش الزامی است."],
      index: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "کاربر الزامی است."],
      index: true,
    },

    amount: {
      type: Number,
      required: [true, "مبلغ پرداخت الزامی است."],
      min: [1000, "مبلغ پرداخت باید حداقل 1000 باشد."],
      validate: {
        validator: (amount) => Number.isSafeInteger(amount),
        message: "مبلغ پرداخت باید یک عدد صحیح معتبر باشد.",
      },
    },

    gateway: {
      type: String,
      enum: ["zarinpal"],
      default: "zarinpal",
      required: true,
    },

    authority: {
      type: String,
      trim: true,
      default: undefined,
    },

    refId: {
      type: String,
      trim: true,
      default: "",
    },

    status: {
      type: String,
      enum: [
        "pending",
        "processing",
        "paid",
        "failed",
        "refunded",
        "cancelled",
      ],
      default: "pending",
      required: true,
    },

    paidAt: {
      type: Date,
      default: null,
    },

    errorMessage: {
      type: String,
      trim: true,
      default: "",
    },
  },
  { timestamps: true },
);

paymentSchema.index({ authority: 1 }, { unique: true, sparse: true });
paymentSchema.index({ orderId: 1, createdAt: -1 });
paymentSchema.index({ userId: 1, createdAt: -1 });

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;
