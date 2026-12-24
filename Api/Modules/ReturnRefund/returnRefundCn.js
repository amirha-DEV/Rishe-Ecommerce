
import mongoose from "mongoose";
import { catchAsync, HandleERROR } from "vanta-api";

import Order from "../Order/orderMd.js";
import Payment from "../Paymant/paymentMd.js";
import ReturnRefund from "./returnRefundMd.js";

// Create Return / Refund Request
export const create = catchAsync(async (req, res, next) => {
  const { orderId, items, reason, description, images } = req.body;

  if (!mongoose.Types.ObjectId.isValid(orderId)) {
    return next(new HandleERROR("Invalid order ID", 400));
  }

  if (!Array.isArray(items) || items.length === 0) {
    return next(new HandleERROR("At least one product is required", 400));
  }

  const order = await Order.findOne({
    _id: orderId,
    userId: req.userId,
  });

  if (!order) {
    return next(new HandleERROR("Order not found", 404));
  }

  if (order.status !== "delivered") {
    return next(
      new HandleERROR("Only delivered orders can be returned", 400),
    );
  }

  if (order.paymentStatus !== "paid") {
    return next(
      new HandleERROR("Order payment is not completed", 400),
    );
  }

  let payment = null;

  if (order.paymentId) {
    payment = await Payment.findOne({
      _id: order.paymentId,
      orderId: order._id,
      userId: req.userId,
      status: "paid",
    });
  } else {
    payment = await Payment.findOne({
      orderId: order._id,
      userId: req.userId,
      status: "paid",
    }).sort({ createdAt: -1 });
  }

  if (!payment) {
    return next(new HandleERROR("Successful payment not found", 404));
  }

  const previousRequests = await ReturnRefund.find({
    orderId: order._id,
    status: {
      $in: ["pending", "approved", "received", "refunded"],
    },
  });

  const returnedQuantities = {};

  previousRequests.forEach((request) => {
    request.items.forEach((item) => {
      const variantId = item.productVariantId.toString();

      returnedQuantities[variantId] =
        (returnedQuantities[variantId] || 0) + item.quantity;
    });
  });

  const returnItems = [];
  const requestedQuantities = {};
  let grossRefundAmount = 0;

  for (const requestedItem of items) {
    const { productVariantId, quantity } = requestedItem;

    if (!mongoose.Types.ObjectId.isValid(productVariantId)) {
      return next(new HandleERROR("Invalid product variant ID", 400));
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      return next(new HandleERROR("Invalid product quantity", 400));
    }

    const variantId = productVariantId.toString();

    if (requestedQuantities[variantId]) {
      return next(
        new HandleERROR(
          "Each product variant can only be added once",
          400,
        ),
      );
    }

    requestedQuantities[variantId] = quantity;

    const orderItem = order.items.find(
      (item) => item.productVariantId.toString() === variantId,
    );

    if (!orderItem) {
      return next(
        new HandleERROR(
          "Product variant does not belong to this order",
          400,
        ),
      );
    }

    const alreadyRequested = returnedQuantities[variantId] || 0;
    const availableQuantity = orderItem.quantity - alreadyRequested;

    if (availableQuantity <= 0 || quantity > availableQuantity) {
      return next(
        new HandleERROR(
          `Only ${Math.max(availableQuantity, 0)} units are available for return`,
          400,
        ),
      );
    }

    const totalPrice = orderItem.unitPrice * quantity;

    grossRefundAmount += totalPrice;

    returnItems.push({
      productId: orderItem.productId,
      productVariantId: orderItem.productVariantId,
      productTitle: orderItem.productTitle,
      productImages: orderItem.productImages,
      quantity,
      unitPrice: orderItem.unitPrice,
      totalPrice,
    });
  }

  // Apply order discount proportionally
  const discountRatio =
    order.totalPrice > 0
      ? Math.min(order.discountAmount / order.totalPrice, 1)
      : 0;

  const requestedRefundAmount = Math.round(
    grossRefundAmount * (1 - discountRatio),
  );

  if (requestedRefundAmount <= 0) {
    return next(
      new HandleERROR("Refund amount must be greater than zero", 400),
    );
  }

  const returnRequest = await ReturnRefund.create({
    orderId: order._id,
    paymentId: payment._id,
    userId: req.userId,
    items: returnItems,
    reason,
    description: description || "",
    images: images || [],
    requestedRefundAmount,
  });

  res.status(201).json({
    success: true,
    message: "Return request created successfully",
    data: {
      returnRequest,
    },
  });
});

// Get Current User's Return Requests
export const getMyRequests = catchAsync(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = { userId: req.userId };

  if (req.query.status) {
    filter.status = req.query.status;
  }

  const [requests, total] = await Promise.all([
    ReturnRefund.find(filter)
      .populate("orderId", "orderNumber status paymentStatus")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    ReturnRefund.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    results: requests.length,
    total,
    currentPage: page,
    totalPages: Math.ceil(total / limit),
    data: { requests },
  });
});

// Get One Return Request
export const getOne = catchAsync(async (req, res, next) => {
  const request = await ReturnRefund.findById(req.params.id)
    .populate("orderId", "orderNumber status paymentStatus")
    .populate("paymentId", "amount gateway status refId")
    .populate("userId", "name email phone")
    .populate("processedBy", "name email");

  if (!request) {
    return next(new HandleERROR("Return request not found", 404));
  }

  const isAdmin = ["admin", "superAdmin"].includes(req.role);

  if (!isAdmin && request.userId._id.toString() !== req.userId.toString()) {
    return next(new HandleERROR("Access denied", 403));
  }

  res.status(200).json({
    success: true,
    data: { request },
  });
});

// Cancel Return Request By User
export const cancel = catchAsync(async (req, res, next) => {
  const request = await ReturnRefund.findOne({
    _id: req.params.id,
    userId: req.userId,
  });

  if (!request) {
    return next(new HandleERROR("Return request not found", 404));
  }

  if (request.status !== "pending") {
    return next(
      new HandleERROR(
        "Only pending return requests can be cancelled",
        400,
      ),
    );
  }

  request.status = "cancelled";
  await request.save();

  res.status(200).json({
    success: true,
    message: "Return request cancelled successfully",
    data: { request },
  });
});

// Admin: Get All Return Requests
export const getAllAdmin = catchAsync(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const filter = {};

  if (req.query.status) {
    filter.status = req.query.status;
  }

  if (req.query.orderId) {
    filter.orderId = req.query.orderId;
  }

  if (req.query.userId) {
    filter.userId = req.query.userId;
  }

  const [requests, total] = await Promise.all([
    ReturnRefund.find(filter)
      .populate("orderId", "orderNumber status")
      .populate("userId", "name email phone")
      .populate("processedBy", "name email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit),

    ReturnRefund.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    results: requests.length,
    total,
    currentPage: page,
    totalPages: Math.ceil(total / limit),
    data: { requests },
  });
});

// Admin: Approve Or Reject Request
export const review = catchAsync(async (req, res, next) => {
  const { status, approvedRefundAmount, adminNote } = req.body;

  const request = await ReturnRefund.findById(req.params.id);

  if (!request) {
    return next(new HandleERROR("Return request not found", 404));
  }

  if (request.status !== "pending") {
    return next(
      new HandleERROR("Only pending requests can be reviewed", 400),
    );
  }

  if (status === "approved") {
    if (
      approvedRefundAmount === undefined ||
      approvedRefundAmount <= 0 ||
      approvedRefundAmount > request.requestedRefundAmount
    ) {
      return next(
        new HandleERROR("Invalid approved refund amount", 400),
      );
    }

    request.approvedRefundAmount = approvedRefundAmount;
  } else {
    request.approvedRefundAmount = 0;
  }

  request.status = status;
  request.adminNote = adminNote || "";
  request.processedBy = req.userId;
  request.processedAt = new Date();

  await request.save();

  res.status(200).json({
    success: true,
    message: `Return request ${status} successfully`,
    data: { request },
  });
});

// Admin: Mark Returned Product As Received
export const markReceived = catchAsync(async (req, res, next) => {
  const request = await ReturnRefund.findById(req.params.id);

  if (!request) {
    return next(new HandleERROR("Return request not found", 404));
  }

  if (request.status !== "approved") {
    return next(
      new HandleERROR(
        "Only approved requests can be marked as received",
        400,
      ),
    );
  }

  request.status = "received";
  request.processedBy = req.userId;
  request.processedAt = new Date();

  await request.save();

  res.status(200).json({
    success: true,
    message: "Returned products marked as received",
    data: { request },
  });
});

// Admin: Record Refund
export const refund = catchAsync(async (req, res, next) => {
  const request = await ReturnRefund.findById(req.params.id);

  if (!request) {
    return next(new HandleERROR("Return request not found", 404));
  }

  if (request.status !== "received") {
    return next(
      new HandleERROR(
        "Only received return requests can be refunded",
        400,
      ),
    );
  }

  if (request.approvedRefundAmount <= 0) {
    return next(new HandleERROR("Invalid refund amount", 400));
  }

  const payment = await Payment.findById(request.paymentId);

  if (!payment) {
    return next(new HandleERROR("Payment not found", 404));
  }

  // Calculate previous completed refunds for this payment
  const previousRefunds = await ReturnRefund.find({
    paymentId: payment._id,
    status: "refunded",
    _id: { $ne: request._id },
  });

  const alreadyRefunded = previousRefunds.reduce(
    (sum, item) => sum + item.approvedRefundAmount,
    0,
  );

  const totalRefunded = alreadyRefunded + request.approvedRefundAmount;

  if (totalRefunded > payment.amount) {
    return next(
      new HandleERROR(
        "Total refund amount cannot exceed payment amount",
        400,
      ),
    );
  }

  request.status = "refunded";
  request.refundedAt = new Date();
  request.processedBy = req.userId;
  request.processedAt = new Date();

  await request.save();

  // Update payment only when the entire payment has been refunded
  if (totalRefunded >= payment.amount) {
    payment.status = "refunded";
    await payment.save();

    await Order.findByIdAndUpdate(request.orderId, {
      paymentStatus: "refunded",
    });
  }

  res.status(200).json({
    success: true,
    message: "Refund recorded successfully",
    data: {
      request,
      totalRefunded,
      paymentFullyRefunded: totalRefunded >= payment.amount,
    },
  });
});

// Admin: Delete Request
export const remove = catchAsync(async (req, res, next) => {
  const request = await ReturnRefund.findById(req.params.id);

  if (!request) {
    return next(new HandleERROR("Return request not found", 404));
  }

  if (["approved", "received", "refunded"].includes(request.status)) {
    return next(
      new HandleERROR(
        "Processed return requests cannot be deleted",
        400,
      ),
    );
  }

  await ReturnRefund.findByIdAndDelete(request._id);

  res.status(200).json({
    success: true,
    message: "Return request deleted successfully",
  });
});
