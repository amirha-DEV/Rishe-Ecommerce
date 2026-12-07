import mongoose from "mongoose";

const orderItemSchema = new mongoose.Schema(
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

    variantSnapshot: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },

    categoryIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category",
      },
    ],

    brandId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Brand",
      default: null,
    },

    quantity: {
      type: Number,
      required: true,
      min: [1, "تعداد محصول باید حداقل یک باشد"],
      validate: {
        validator: Number.isInteger,
        message: "تعداد محصول باید عدد صحیح باشد",
      },
    },

    unitPrice: {
      type: Number,
      required: true,
      min: [0, "قیمت محصول نمی‌تواند منفی باشد"],
    },

    totalPrice: {
      type: Number,
      required: true,
      min: [0, "قیمت کل محصول نمی‌تواند منفی باشد"],
    },
  },
  { _id: false },
);

const orderAddressSchema = new mongoose.Schema(
  {
    title: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },

    description: {
      type: mongoose.Schema.Types.Mixed,
      default: null,
    },

    city: {
      type: String,
      required: true,
      trim: true,
    },

    province: {
      type: String,
      required: true,
      trim: true,
    },

    postalCode: {
      type: String,
      required: true,
    },

    receiverFullName: {
      type: String,
      required: true,
      trim: true,
    },

    receiverPhoneNumber: {
      type: String,
      required: true,
      trim: true,
    },

    lat: {
      type: Number,
      required: true,
    },

    lng: {
      type: Number,
      required: true,
    },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      required: true,
      default: () =>
        `ORD-${new mongoose.Types.ObjectId()
          .toString()
          .slice(-8)
          .toUpperCase()}`,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items) => items.length > 0,
        message: "سفارش باید حداقل شامل یک محصول باشد",
      },
    },

    shippingAddress: {
      type: orderAddressSchema,
      required: true,
    },

    totalPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    discountAmount: {
      type: Number,
      default: 0,
      min: 0,
    },

    shippingCost: {
      type: Number,
      default: 0,
      min: 0,
    },

    finalPrice: {
      type: Number,
      required: true,
      min: 0,
    },

    discountId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Discount",
      default: null,
    },

    discountCode: {
      type: String,
      default: null,
      trim: true,
    },

    status: {
      type: String,
      enum: [
        "pending",
        "confirmed",
        "processing",
        "shipped",
        "delivered",
        "cancelled",
      ],
      default: "pending",
    },

    paymentStatus: {
      type: String,
      enum: ["pending", "paid", "failed", "refunded"],
      default: "pending",
    },

    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
      default: null,
    },

    authority: {
      type: String,
      default: null,
      index: true,
    },

    refId: {
      type: String,
      default: "",
    },

    trackingCode: {
      type: String,
      default: "",
      trim: true,
    },

    cancellationReason: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true },
);

orderSchema.index({ userId: 1, createdAt: -1 });
orderSchema.index({ status: 1 });

const Order = mongoose.model("Order", orderSchema);

export default Order;
