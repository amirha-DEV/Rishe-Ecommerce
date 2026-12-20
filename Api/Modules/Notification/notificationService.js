import mongoose from "mongoose";
import Notification from "./notificationMd.js";
import { getIO } from "../../Config/socket.js";

export const createNotification = async ({
  recipientId,
  type,
  title,
  message,
  relatedId = null,
  relatedModel = null,
}) => {
  if (!mongoose.isValidObjectId(recipientId)) {
    throw new Error("Invalid notification recipient ID");
  }

  const notification = await Notification.create({
    recipientId,
    type,
    title,
    message,
    relatedId,
    relatedModel,
  });

  try {
    getIO().to(recipientId.toString()).emit("newNotification", notification);
  } catch (error) {
    console.error("Notification socket error:", error.message);
  }

  return notification;
};
