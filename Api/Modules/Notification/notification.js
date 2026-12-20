import { Router } from "express";
import {
  validateGetAllNotifications,
  validateNotificationId,
} from "./notificationValidator.js";
import {
  getAll,
  getUnreadCount,
  markAllAsRead,
  markAsRead,
  remove,
} from "./notificationCn.js";

const notificationRouter = Router();
notificationRouter.route("/").get(validateGetAllNotifications, getAll);
notificationRouter.route("/unread-count").get(getUnreadCount);
notificationRouter.route("/read-all").patch(markAllAsRead);
notificationRouter.route("/:id/read").patch(validateNotificationId, markAsRead);
notificationRouter.route("/:id").delete(validateNotificationId, remove);


export default notificationRouter