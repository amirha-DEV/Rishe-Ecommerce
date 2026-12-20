import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import Conversation from "../Conversation/conversationMd.js";
import Message from "./messageMd.js";
import fs from "fs";
import path from "path";
import { __dirname } from "../../app.js";
import { getIO } from "../../Config/socket.js";

// Get All
export const getAll = catchAsync(async (req, res, next) => {
  const conversation = await Conversation.findById(req.params.conversationId);

  if (!conversation) {
    return next(new HandleERROR("مکالمه پیدا نشد", 404));
  }

  if (
    req.role === "user" &&
    conversation.userId.toString() !== req.userId.toString()
  ) {
    return next(new HandleERROR("Access denied", 403));
  }

  const features = new ApiFeatures(Message, req.query, req.role)
    .addManualFilters({ conversationId: conversation._id })
    .sort()
    .limitFields()
    .paginate()
    .populate({
      path: "senderId",
      select: "fullName phone",
    });

  const result = await features.execute();
  return res.status(200).json(result);
});

// Create
export const create = catchAsync(async (req, res, next) => {
  const { conversationId } = req.params;
  const { content = "", attachments = [] } = req.body;

  const conversation = await Conversation.findById(conversationId);

  if (!conversation) {
    return next(new HandleERROR("مکالمه پیدا نشد", 404));
  }

  if (
    req.role === "user" &&
    conversation.userId.toString() !== req.userId.toString()
  ) {
    return next(new HandleERROR("Access denied", 403));
  }

  if (conversation.status !== "open") {
    return next(
      new HandleERROR("پیام ها فقط برای مکالمات باز شده ارسال میشن", 400),
    );
  }

  if (typeof content !== "string") {
    return next(new HandleERROR("Content must be a string", 400));
  }

  if (!Array.isArray(attachments)) {
    return next(new HandleERROR("Attachments must be an array", 400));
  }

  if (!content.trim() && attachments.length === 0) {
    return next(
      new HandleERROR("Message content or attachment is required", 400),
    );
  }

  for (const file of attachments) {
    if (
      !file.url ||
      !file.fileName ||
      !file.fileType ||
      typeof file.fileSize !== "number" ||
      file.fileSize < 0 ||
      path.basename(file.url) !== file.url
    ) {
      return next(new HandleERROR("Invalid attachment data", 400));
    }

    const filePath = path.join(__dirname, "Public", file.url);

    if (!fs.existsSync(filePath)) {
      return next(new HandleERROR("Attachment file not found", 404));
    }
  }

  const messageAttachments = attachments.map((file) => ({
    url: file.url,
    fileName: file.fileName,
    fileType: file.fileType,
    fileSize: file.fileSize,
  }));

  const message = await Message.create({
    conversationId,
    senderId: req.userId,
    senderRole: req.role,
    content: content.trim(),
    attachments: messageAttachments,
  });

  conversation.lastMessage = content.trim() ? content.trim() : "Attachment";

  conversation.lastMessageAt = message.createdAt;

  await conversation.save();

  await message.populate({
    path: "senderId",
    select: "fullName phone",
  });

  try {
    getIO().to(conversationId).emit("newMessage", message);
  } catch (error) {
    console.error("Socket emit error:", error.message);
  }

  return res.status(201).json({
    success: true,
    data: message,
    message: "پیام با موفقیت ارسال شد",
  });
});
