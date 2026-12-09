import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";

import Conversation from "./conversationMd.js";
import User from "../User/userMd.js";
import { Result } from "express-validator";

// Get All
export const getAll = catchAsync(async (req, res, next) => {
  const condition =
    req.role === "admin" || req.role === "superAdmin"
      ? {}
      : { userId: req.userId };

  const features = new ApiFeatures(Conversation, req.query, req.role)
    .addManualFilters(condition)
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate({
      path: "userId",
      select: "fullName phone",
    });

  const result = await features.execute();
  return res.status(200).json(result);
});

// Get One
export const getOne = catchAsync(async (req, res, next) => {
  const condition =
    req.role === "admin" || req.role === "superAdmin"
      ? { _id: req.params.id }
      : { _id: req.params.id, userId: req.userId };

  const conversation = await Conversation.findOne(condition)
    .populate("userId", "fullName phone")
    .populate("assignedTo", "fullName phone");

  if (!conversation) {
    return next(new HandleERROR("Conversation not found", 404));
  }

  res.status(200).json({
    success: true,
    data: conversation,
  });
});

// Create
export const create = catchAsync(async (req, res, next) => {
  if (req.role !== "user") {
    return next(new HandleERROR("Only users can create conversations", 403));
  }

  const activeConversation = await Conversation.findOne({
    userId: req.userId,
    status: { $in: ["pending", "open"] },
  });

  if (activeConversation) {
    return next(
      new HandleERROR("You already have an active conversation", 400),
    );
  }

  const conversation = await Conversation.create({
    userId: req.userId,
    subject: req.body.subject,
  });

  res.status(201).json({
    success: true,
    data: conversation,
    message: "Conversation created successfully",
  });
});

// Open
export const open = catchAsync(async (req, res, next) => {
  if (req.role !== "admin" && req.role !== "superAdmin") {
    return next(new HandleERROR("Access denied", 403));
  }

  const conversation = await Conversation.findById(req.params.id);

  if (!conversation) {
    return next(new HandleERROR("Conversation not found", 404));
  }

  if (conversation.status !== "pending") {
    return next(
      new HandleERROR("Only pending conversations can be opened", 400),
    );
  }

  conversation.status = "open";
  await conversation.save();

  res.status(200).json({
    success: true,
    data: conversation,
    message: "Conversation opened successfully",
  });
});

// Close
export const close = catchAsync(async (req, res, next) => {
  if (req.role !== "admin" && req.role !== "superAdmin") {
    return next(new HandleERROR("Access denied", 403));
  }

  const conversation = await Conversation.findById(req.params.id);

  if (!conversation) {
    return next(new HandleERROR("Conversation not found", 404));
  }

  if (conversation.status === "closed") {
    return next(new HandleERROR("Conversation is already closed", 400));
  }

  conversation.status = "closed";
  await conversation.save();

  res.status(200).json({
    success: true,
    data: conversation,
    message: "Conversation closed successfully",
  });
});

// Assign
export const assign = catchAsync(async (req, res, next) => {
  if (req.role !== "admin" && req.role !== "superAdmin") {
    return next(new HandleERROR("Access denied", 403));
  }

  const { assignedTo } = req.body;

  const conversation = await Conversation.findById(req.params.id);

  if (!conversation) {
    return next(new HandleERROR("Conversation not found", 404));
  }

  if (conversation.status === "closed") {
    return next(new HandleERROR("Cannot assign a closed conversation", 400));
  }

  const admin = await User.findOne({
    _id: assignedTo,
    role: { $in: ["admin", "superAdmin"] },
  });

  if (!admin) {
    return next(new HandleERROR("Admin not found", 404));
  }

  conversation.assignedTo = assignedTo;

  await conversation.save();
  await conversation.populate("assignedTo", "fullName phone");

  res.status(200).json({
    success: true,
    data: conversation,
    message: "Conversation assigned successfully",
  });
});
