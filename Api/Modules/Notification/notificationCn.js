import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Notification from "./notificationMd.js";

// Get All Notifications
export const getAll = catchAsync(async (req, res, next) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.min(Number(req.query.limit) || 10, 100);
  const skip = (page - 1) * limit;

  const sort = req.query.sort || "-createdAt";

  const filter = {
    recipientId: req.userId,
  };

  const [notifications, total] = await Promise.all([
    Notification.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit),

    Notification.countDocuments(filter),
  ]);

  return res.status(200).json({
    success: true,
    results: notifications.length,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    data: notifications,
  });
});

// Get Unread Notifications Count
export const getUnreadCount = catchAsync(async (req, res, next) => {
  const count = await Notification.countDocuments({
    recipientId: req.userId,
    isRead: false,
  });

  return res.status(200).json({
    success: true,
    data: { count },
  });
});

// Mark One Notification As Read
export const markAsRead = catchAsync(async (req, res, next) => {
  const notification = await Notification.findOne({
    _id: req.params.id,
    recipientId: req.userId,
  });

  if (!notification) {
    return next(new HandleERROR("اعلان پیدا نشد", 404));
  }

  if (!notification.isRead) {
    notification.isRead = true;
    notification.readAt = new Date();

    await notification.save();
  }

  return res.status(200).json({
    success: true,
    data: notification,
    message: "اعلان با موفقیت خوانده شد",
  });
});

// Mark All Notifications As Read
export const markAllAsRead = catchAsync(async (req, res, next) => {
  await Notification.updateMany(
    {
      recipientId: req.userId,
      isRead: false,
    },
    {
      $set: {
        isRead: true,
        readAt: new Date(),
      },
    },
  );

  return res.status(200).json({
    success: true,
    message: "تمام اعلان‌ها خوانده شدند",
  });
});

// Remove One Notification
export const remove = catchAsync(async (req, res, next) => {
  const notification = await Notification.findOneAndDelete({
    _id: req.params.id,
    recipientId: req.userId,
  });

  if (!notification) {
    return next(new HandleERROR("اعلان پیدا نشد", 404));
  }

  return res.status(200).json({
    success: true,
    message: "اعلان با موفقیت حذف شد",
  });
});
