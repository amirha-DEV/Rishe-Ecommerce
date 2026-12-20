import mongoose from "mongoose";
import { localizedSchema } from "../../Utils/Schemas/localizedSchema.js";

const notificationSchema = new mongoose.Schema(
  {
    recipientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Recipient is required"],
    },

    type: {
      type: String,
      enum: [
        "order_created",
        "order_status_changed",
        "payment_success",
        "payment_failed",
        "order_shipped",
        "support_message",
        "support_reply",
      ],
      required: [true, "Notification type is required"],
    },

    title: {
      type: localizedSchema,
      required: true,
    },

    message: {
      type: localizedSchema,
      required: true,
    },

    relatedId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    relatedModel: {
      type: String,
      enum: ["Order", "Conversation", null],
      default: null,
    },

    isRead: {
      type: Boolean,
      default: false,
    },

    readAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

notificationSchema.index({
  recipientId: 1,
  isRead: 1,
  createdAt: -1,
});

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;
