import Order from "./orderMd.js";
import Cart from "../Cart/cartMd.js";
import Address from "../Address/addressMd.js";
import Discount from "../Discount/discountMd.js";
import ProductVariant from "../ProductVariant/productVariantMd.js";
import { validateCode } from "../Discount/discountCn.js";

import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";

import {
  createPayment,
  verifyPayment,
  ZARINPAL,
} from "../../Services/zarinpalService.js";
import Payment from "../Paymant/paymentMd.js";
import { createNotification } from "../Notification/notificationService.js";

// Add Order Status History
const addOrderStatusHistory = (
  order,
  newStatus,
  changedBy = null,
  changedByRole = "system",
  note = "",
) => {
  if (order.status === newStatus) return false;

  const previousStatus = order.status;

  order.status = newStatus;

  order.statusHistory.push({
    from: previousStatus,
    to: newStatus,
    changedBy,
    changedByRole,
    changedAt: new Date(),
    note,
  });

  return true;
};

// Get All Orders
export const getAll = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Order, req.query, req.role)
    .addManualFilters(
      req.role === "admin" || req.role === "superAdmin"
        ? {}
        : { userId: req.userId },
    )
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate({
      path: "userId",
      select: "phoneNumber fullName",
    });

  const result = await features.execute();

  return res.status(200).json(result);
});

// Get One Order
export const getOne = catchAsync(async (req, res, next) => {
  const condition =
    req.role === "admin" || req.role === "superAdmin"
      ? { _id: req.params.id }
      : {
          $and: [{ userId: req.userId }, { _id: req.params.id }],
        };

  const features = new ApiFeatures(Order, req.query, req.role)
    .addManualFilters(condition)
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate({
      path: "userId",
      select: "phoneNumber fullName",
    })
    .populate({
      path: "paymentId",
      select: "amount gateway status refId paidAt",
    });

  const result = await features.execute();

  return res.status(200).json(result);
});

// Update Order
export const update = catchAsync(async (req, res, next) => {
  const {
    authority,
    userId,
    paymentStatus,
    paymentId,
    refId,
    discountId,
    discountCode,
    totalPrice,
    discountAmount,
    finalPrice,
    items,
    ...otherData
  } = req.body;

  const allowedFields = {};

  if (otherData.trackingCode !== undefined) {
    allowedFields.trackingCode = otherData.trackingCode;
  }

  if (otherData.cancellationReason !== undefined) {
    allowedFields.cancellationReason = otherData.cancellationReason;
  }

  const order = await Order.findById(req.params.id);

  if (!order) {
    return next(new HandleERROR("سفارش موردنظر پیدا نشد.", 404));
  }

  if (otherData.status !== undefined) {
    addOrderStatusHistory(
      order,
      otherData.status,
      req.userId,
      req.role,
      otherData.cancellationReason || "Order status updated by admin",
    );
  }

  Object.assign(order, allowedFields);

  if (
    otherData.status === undefined &&
    Object.keys(allowedFields).length === 0
  ) {
    return next(new HandleERROR("فیلدی برای به‌روزرسانی ارسال نشده است.", 400));
  }

  await order.save();

  return res.status(200).json({
    success: true,
    data: order,
    message: "سفارش با موفقیت به‌روزرسانی شد.",
  });
});
// Payment
export const payment = catchAsync(async (req, res, next) => {
  const { code = null, addressId } = req.body;
  const userId = req.userId;

  // Validate Address
  if (!addressId) {
    return next(new HandleERROR("آدرس الزامی است.", 400));
  }

  const address = await Address.findOne({
    _id: addressId,
    userId,
  });

  if (!address) {
    return next(new HandleERROR("آدرس موردنظر پیدا نشد.", 404));
  }

  // Get Cart
  const cart = await Cart.findOne({ userId }).populate([
    {
      path: "items.productId",
      select: "title images isPublished",
    },
    {
      path: "items.productVariantId",
      select: "price stock isMadeToOrder isActive attributes details",
      populate: [
        { path: "attributes.attributeId", select: "name" },
        { path: "details.attributeId", select: "name" },
      ],
    },
    {
      path: "items.categoryIds",
      select: "title",
    },
    {
      path: "items.brandId",
      select: "title",
    },
  ]);

  if (!cart || !cart.items?.length) {
    return next(new HandleERROR("سبد خرید شما خالی است.", 400));
  }

  // Validate Cart Items
  let change = false;
  let totalPrice = 0;

  const validItems = [];

  for (const item of cart.items) {
    const product = item.productId;
    const variant = item.productVariantId;

    if (!product?.isPublished || !variant?.isActive) {
      change = true;
      continue;
    }

    let quantity = item.cartQuantity;

    if (!Number.isInteger(quantity) || quantity <= 0) {
      change = true;
      continue;
    }

    if (!variant.isMadeToOrder) {
      if (variant.stock <= 0) {
        change = true;
        continue;
      }

      if (quantity > variant.stock) {
        quantity = variant.stock;
        change = true;
      }
    }

    if (!Number.isFinite(variant.price) || variant.price < 0) {
      return next(
        new HandleERROR("قیمت یکی از محصولات معتبر نیست.", 400),
      );
    }

    totalPrice += quantity * variant.price;

    validItems.push({
      productId: product._id,
      productVariantId: variant._id,
      cartQuantity: quantity,
      categoryIds: (item.categoryIds || [])
        .filter(Boolean)
        .map((category) => category._id),
      brandId: item.brandId?._id || null,
    });
  }

  // Update Cart If Changed
  if (
    change ||
    cart.totalPrice !== totalPrice ||
    cart.finalPrice !== totalPrice
  ) {
    cart.items = validItems;
    cart.totalPrice = totalPrice;
    cart.finalPrice = totalPrice;

    await cart.save();

    return res.status(400).json({
      success: false,
      message: "سبد خرید شما تغییر کرده است. لطفاً آن را بررسی کنید.",
      data: cart,
    });
  }

  // Validate Discount
  let discount = null;
  let discountAmount = 0;

  if (code) {
    discount = await Discount.findOne({
      code: code.trim().toUpperCase(),
    });

    if (!discount) {
      return next(new HandleERROR("کد تخفیف نامعتبر است.", 400));
    }

    const validation = validateCode(
      userId,
      { finalPrice: totalPrice },
      discount,
    );

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "کد تخفیف نامعتبر است.",
        error: validation.message,
      });
    }

    if (discount.type === "fixed") {
      discountAmount = Math.min(discount.value, totalPrice);
    } else if (discount.type === "percentage") {
      discountAmount = Math.round(
        totalPrice * (discount.value / 100),
      );
    }
  }

  // Calculate Final Price
  const shippingCost = 0;

  const finalPrice = Math.max(
    0,
    totalPrice - discountAmount + shippingCost,
  );

  // Zarinpal requires an integer amount of at least 1000
  if (!Number.isSafeInteger(finalPrice) || finalPrice < 1000) {
    return next(
      new HandleERROR(
        "مبلغ نهایی سفارش باید حداقل 1000 و یک عدد صحیح باشد.",
        400,
      ),
    );
  }

  // Create Order Items Snapshot
  const orderItems = cart.items.map((item) => {
    const product = item.productId;
    const variant = item.productVariantId;

    return {
      productId: product._id,
      productVariantId: variant._id,

      productTitle: product.title,
      productImages: product.images || [],

      variantSnapshot: {
        attributes: (variant.attributes || []).map((attribute) => ({
          attributeId:
            attribute.attributeId?._id || attribute.attributeId,
          valueId: attribute.valueId,
        })),

        details: (variant.details || []).map((detail) => ({
          attributeId:
            detail.attributeId?._id || detail.attributeId,
          value: detail.value,
        })),

        isMadeToOrder: variant.isMadeToOrder,
      },

      categoryIds: (item.categoryIds || [])
        .filter(Boolean)
        .map((category) => category._id),

      brandId: item.brandId?._id || null,

      quantity: item.cartQuantity,
      unitPrice: variant.price,
      totalPrice: item.cartQuantity * variant.price,
    };
  });

  // Generate Order Number
  const orderNumber = `RS-${Date.now()}-${Math.random()
    .toString(36)
    .slice(2, 8)
    .toUpperCase()}`;

  // Create Order
  const order = await Order.create({
    orderNumber,
    userId,
    items: orderItems,

    shippingAddress: {
      title: address.title || "",
      description: address.description,
      province: address.province,
      city: address.city,
      postalCode: address.postalCode,

      // Map Address fields to Order Schema fields
      receiverName:
        address.receiverFullName || address.receiverName,

      receiverPhone:
        address.receiverPhoneNumber || address.receiverPhone,

      latitude: address.lat ?? address.latitude ?? null,
      longitude: address.lng ?? address.longitude ?? null,
    },

    totalPrice,
    discountAmount,
    discountId: discount?._id || null,
    discountCode: discount?.code || null,
    shippingCost,
    finalPrice,

    status: "pending",

    statusHistory: [
      {
        from: null,
        to: "pending",
        changedBy: userId,
        changedByRole: "user",
        changedAt: new Date(),
        note: "Order created",
      },
    ],

    paymentStatus: "pending",
  });

  // Create Payment
  let payment;

  try {
    payment = await Payment.create({
      orderId: order._id,
      userId,
      amount: order.finalPrice,
      gateway: "zarinpal",
      status: "pending",
    });

    order.paymentId = payment._id;
    await order.save();
  } catch (error) {
    if (payment?._id) {
      await Payment.findByIdAndDelete(payment._id);
    }

    await Order.findByIdAndDelete(order._id);

    throw error;
  }

  // Request Payment Gateway
  let createBankGateway;

  try {
    createBankGateway = await createPayment(
      order.finalPrice,
      "پرداخت سفارش Rishe",
      order._id,
    );
  } catch (error) {
    payment.errorMessage = `Gateway request error: ${error.message}`.slice(
      0,
      500,
    );

    await payment.save();

    throw error;
  }

  // Check Gateway Response
  if (createBankGateway?.data?.code !== 100) {
    payment.status = "failed";

    payment.errorMessage =
      createBankGateway?.data?.message ||
      "Zarinpal could not create the payment request.";

    await payment.save();

    return res.status(502).json({
      success: false,
      message:
        createBankGateway?.data?.message ||
        "درگاه بانکی پاسخگو نیست.",
      data: {
        orderId: order._id,
        paymentId: payment._id,
      },
    });
  }

  const authority = createBankGateway.data.authority;

  if (!authority) {
    payment.errorMessage =
      "Zarinpal returned success without an authority.";

    await payment.save();

    return res.status(502).json({
      success: false,
      message: "شناسه پرداخت از درگاه دریافت نشد.",
      data: {
        orderId: order._id,
        paymentId: payment._id,
      },
    });
  }

  // Save Authority in Payment
  payment.authority = authority;
  await payment.save();

  // Save Authority in Order
  order.authority = authority;
  await order.save();

  // Create Order Notification
  try {
    await createNotification({
      recipientId: userId,
      type: "order_created",

      title: {
        fa: "ثبت سفارش",
        en: "Order Created",
      },

      message: {
        fa: "سفارش شما با موفقیت ثبت شد و در انتظار پرداخت است.",
        en: "Your order has been created successfully and is waiting for payment.",
      },

      relatedId: order._id,
      relatedModel: "Order",
    });
  } catch (error) {
    console.error("Order notification error:", error.message);
  }

  // Response
  return res.status(201).json({
    success: true,
    message: "سفارش با موفقیت ایجاد شد.",

    data: {
      orderId: order._id,
      paymentId: payment._id,
      orderNumber: order.orderNumber,
      finalPrice: order.finalPrice,
      bankGateway: ZARINPAL.GATEWAY + authority,
    },
  });
});

// Bank Callback
export const bankCallBack = catchAsync(async (req, res, next) => {
  const { Authority, Status } = req.query;

  const successUrl = `${process.env.FRONTEND_URL}/success-payment`;
  const failedUrl = `${process.env.FRONTEND_URL}/failed-payment`;
  const pendingUrl = `${process.env.FRONTEND_URL}/pending-payment`;

  if (!Authority) return res.redirect(failedUrl);

  const payment = await Payment.findOne({ authority: Authority });

  if (!payment) return res.redirect(failedUrl);

  const order = await Order.findById(payment.orderId);

  if (!order) return res.redirect(failedUrl);

  // Check if payment is already completed
  if (payment.status === "paid" && order.paymentStatus === "paid") {
    return res.redirect(successUrl);
  }

  if (payment.status === "processing") {
    return res.redirect(pendingUrl);
  }

  if (payment.status !== "pending") {
    return res.redirect(failedUrl);
  }

  // Check gateway status
  if (Status !== "OK") {
    await Payment.findOneAndUpdate(
      { _id: payment._id, status: "pending" },
      {
        $set: {
          status: "failed",
          errorMessage: "Payment was cancelled by user.",
        },
      },
    );

    return res.redirect(failedUrl);
  }

  // Claim payment to prevent duplicate processing
  const claimedPayment = await Payment.findOneAndUpdate(
    {
      _id: payment._id,
      status: "pending",
    },
    {
      $set: { status: "processing" },
    },
    { new: true },
  );

  if (!claimedPayment) {
    const currentPayment = await Payment.findById(payment._id);

    return res.redirect(
      currentPayment?.status === "paid" ? successUrl : pendingUrl,
    );
  }

  const decrementedVariants = [];

  try {
    // Verify payment with Zarinpal
    const verify = await verifyPayment({
      amount: claimedPayment.amount,
      authority: claimedPayment.authority,
    });

    console.log("ZARINPAL VERIFY RESPONSE:", verify);

    if (![100, 101].includes(verify?.data?.code)) {
      claimedPayment.status = "failed";
      claimedPayment.errorMessage =
        verify?.data?.message || "Payment verification failed.";

      await claimedPayment.save();

      return res.redirect(failedUrl);
    }

    if (order.paymentStatus !== "pending") {
      throw new Error("Order cannot be paid.");
    }

    // Decrease stock
    for (const item of order.items) {
      if (item.variantSnapshot?.isMadeToOrder) continue;

      const variant = await ProductVariant.findOneAndUpdate(
        {
          _id: item.productVariantId,
          stock: { $gte: item.quantity },
        },
        {
          $inc: { stock: -item.quantity },
        },
        { new: true },
      );

      if (!variant) {
        throw new Error(
          `Insufficient stock for variant ${item.productVariantId}`,
        );
      }

      decrementedVariants.push({
        variantId: item.productVariantId,
        quantity: item.quantity,
      });
    }

    const refId = String(verify.data.ref_id);

    // Update order and register status history
    const orderUpdate = {
      $set: {
        paymentStatus: "paid",
        paymentId: claimedPayment._id,
        refId,
      },
    };

    if (order.status !== "confirmed") {
      orderUpdate.$set.status = "confirmed";

      orderUpdate.$push = {
        statusHistory: {
          from: order.status,
          to: "confirmed",
          changedBy: null,
          changedByRole: "system",
          changedAt: new Date(),
          note: "Payment successfully verified",
        },
      };
    }

    const updatedOrder = await Order.findOneAndUpdate(
      {
        _id: order._id,
        paymentStatus: "pending",
      },
      orderUpdate,
      { new: true },
    );

    if (!updatedOrder) {
      throw new Error("Order payment could not be completed.");
    }

    // Update payment
    claimedPayment.status = "paid";
    claimedPayment.refId = refId;
    claimedPayment.paidAt = new Date();
    claimedPayment.errorMessage = "";

    await claimedPayment.save();

    // Send payment success notification
    try {
      await createNotification({
        recipientId: order.userId,
        type: "payment_success",
        title: {
          fa: "پرداخت موفق",
          en: "Payment Successful",
        },
        message: {
          fa: "پرداخت سفارش شما با موفقیت انجام شد.",
          en: "Your order payment was successful.",
        },
        relatedId: order._id,
        relatedModel: "Order",
      });
    } catch (error) {
      console.error("Payment success notification error:", error.message);
    }

    // Register discount usage
    if (order.discountId) {
      try {
        const discount = await Discount.findById(order.discountId);

        if (discount) {
          discount.usedCount += 1;

          const userUsage = discount.userUsage.find(
            (item) => item.userId.toString() === order.userId.toString(),
          );

          if (userUsage) {
            userUsage.usedCount += 1;
          } else {
            discount.userUsage.push({
              userId: order.userId,
              usedCount: 1,
            });
          }

          await discount.save();
        }
      } catch (error) {
        console.error("Discount usage error:", error.message);
      }
    }

    return res.redirect(successUrl);
  } catch (error) {
    console.error("Payment confirmation error:", error.message);

    const currentOrder = await Order.findById(order._id);

    // If order is not paid, restore decreased stock
    if (currentOrder?.paymentStatus !== "paid") {
      for (const item of decrementedVariants) {
        await ProductVariant.updateOne(
          { _id: item.variantId },
          { $inc: { stock: item.quantity } },
        );
      }

      claimedPayment.status = "pending";
    } else {
      // Order is already paid; try to synchronize payment
      claimedPayment.status = "paid";
      claimedPayment.refId = currentOrder.refId;
      claimedPayment.paidAt = claimedPayment.paidAt || new Date();
    }

    claimedPayment.errorMessage = error.message;
    await claimedPayment.save();

    return res.redirect(
      currentOrder?.paymentStatus === "paid" ? successUrl : pendingUrl,
    );
  }
});

// Check Payment
export const checkPayment = catchAsync(async (req, res, next) => {
  const { orderId } = req.body;

  if (!orderId) {
    return next(new HandleERROR("شناسه سفارش الزامی است.", 400));
  }

  const order = await Order.findById(orderId);

  if (!order) {
    return next(new HandleERROR("سفارش پیدا نشد.", 404));
  }

  if (
    order.userId.toString() !== req.userId.toString() &&
    req.role !== "admin" &&
    req.role !== "superAdmin"
  ) {
    return next(new HandleERROR("شما دسترسی لازم را ندارید.", 403));
  }

  if (order.paymentStatus === "paid") {
    return res.status(200).json({
      success: true,
      data: order,
      message: "این سفارش قبلاً پرداخت شده است.",
    });
  }

  const payment = await Payment.findOne({
    _id: order.paymentId,
    orderId: order._id,
  });

  if (!payment) {
    return next(new HandleERROR("تراکنش پرداخت پیدا نشد.", 404));
  }

  if (payment.status === "processing") {
    return res.status(200).json({
      success: true,
      data: { order, payment },
      message: "پرداخت در حال پردازش است.",
    });
  }

  if (payment.status === "paid") {
    return res.status(200).json({
      success: true,
      data: { order, payment },
      message: "پرداخت قبلاً تأیید شده است.",
    });
  }

  if (payment.status !== "pending") {
    return res.status(200).json({
      success: false,
      data: { order, payment },
      message: "این تلاش پرداخت ناموفق بوده است.",
    });
  }

  // Claim payment to prevent duplicate processing
  const claimedPayment = await Payment.findOneAndUpdate(
    {
      _id: payment._id,
      status: "pending",
    },
    {
      $set: { status: "processing" },
    },
    { new: true },
  );

  if (!claimedPayment) {
    const currentPayment = await Payment.findById(payment._id);
    const currentOrder = await Order.findById(order._id);

    return res.status(200).json({
      success: currentPayment?.status === "paid",
      data: {
        order: currentOrder,
        payment: currentPayment,
      },
      message:
        currentPayment?.status === "paid"
          ? "پرداخت تأیید شده است."
          : "پرداخت در حال پردازش است.",
    });
  }

  const decrementedVariants = [];

  try {
    // Verify payment with Zarinpal
    const verify = await verifyPayment({
      amount: claimedPayment.amount,
      authority: claimedPayment.authority,
    });

    if (![100, 101].includes(verify?.data?.code)) {
      claimedPayment.status = "failed";
      claimedPayment.errorMessage =
        verify?.data?.message || "Payment verification failed.";

      await claimedPayment.save();

      return res.status(200).json({
        success: false,
        data: { order, payment: claimedPayment },
        message: "پرداخت ناموفق بوده است.",
      });
    }

    if (order.paymentStatus !== "pending") {
      throw new Error("Order cannot be paid.");
    }

    // Decrease stock
    for (const item of order.items) {
      if (item.variantSnapshot?.isMadeToOrder) continue;

      const variant = await ProductVariant.findOneAndUpdate(
        {
          _id: item.productVariantId,
          stock: { $gte: item.quantity },
        },
        {
          $inc: { stock: -item.quantity },
        },
        { new: true },
      );

      if (!variant) {
        throw new Error(
          `Insufficient stock for variant ${item.productVariantId}`,
        );
      }

      decrementedVariants.push({
        variantId: item.productVariantId,
        quantity: item.quantity,
      });
    }

    const refId = String(verify.data.ref_id);

    // Update order and register status history
    const orderUpdate = {
      $set: {
        paymentStatus: "paid",
        paymentId: claimedPayment._id,
        refId,
      },
    };

    if (order.status !== "confirmed") {
      orderUpdate.$set.status = "confirmed";

      orderUpdate.$push = {
        statusHistory: {
          from: order.status,
          to: "confirmed",
          changedBy: null,
          changedByRole: "system",
          changedAt: new Date(),
          note: "Payment successfully verified",
        },
      };
    }

    const updatedOrder = await Order.findOneAndUpdate(
      {
        _id: order._id,
        paymentStatus: "pending",
      },
      orderUpdate,
      { new: true },
    );

    if (!updatedOrder) {
      throw new Error("Order payment could not be completed.");
    }

    // Update payment
    claimedPayment.status = "paid";
    claimedPayment.refId = refId;
    claimedPayment.paidAt = new Date();
    claimedPayment.errorMessage = "";

    await claimedPayment.save();

    // Send payment success notification
    try {
      await createNotification({
        recipientId: order.userId,
        type: "payment_success",
        title: {
          fa: "پرداخت موفق",
          en: "Payment Successful",
        },
        message: {
          fa: "پرداخت سفارش شما با موفقیت انجام شد.",
          en: "Your order payment was successful.",
        },
        relatedId: order._id,
        relatedModel: "Order",
      });
    } catch (error) {
      console.error("Payment success notification error:", error.message);
    }

    // Register discount usage
    if (order.discountId) {
      try {
        const discount = await Discount.findById(order.discountId);

        if (discount) {
          discount.usedCount += 1;

          const userUsage = discount.userUsage.find(
            (item) => item.userId.toString() === order.userId.toString(),
          );

          if (userUsage) {
            userUsage.usedCount += 1;
          } else {
            discount.userUsage.push({
              userId: order.userId,
              usedCount: 1,
            });
          }

          await discount.save();
        }
      } catch (error) {
        console.error("Discount usage error:", error.message);
      }
    }

    return res.status(200).json({
      success: true,
      data: {
        order: updatedOrder,
        payment: claimedPayment,
      },
      message: "پرداخت سفارش با موفقیت تأیید شد.",
    });
  } catch (error) {
    console.error("Payment confirmation error:", error.message);

    const currentOrder = await Order.findById(order._id);

    if (currentOrder?.paymentStatus !== "paid") {
      // Restore decreased stock
      for (const item of decrementedVariants) {
        await ProductVariant.updateOne(
          { _id: item.variantId },
          { $inc: { stock: item.quantity } },
        );
      }

      claimedPayment.status = "pending";
    } else {
      claimedPayment.status = "paid";
      claimedPayment.refId = currentOrder.refId;
      claimedPayment.paidAt = claimedPayment.paidAt || new Date();
    }

    claimedPayment.errorMessage = error.message;
    await claimedPayment.save();

    return res.status(200).json({
      success: false,
      data: {
        order: currentOrder,
        payment: claimedPayment,
      },
      message:
        currentOrder?.paymentStatus === "paid"
          ? "پرداخت ثبت شده است."
          : "پرداخت تأیید شده اما پردازش سفارش با مشکل مواجه شده است.",
    });
  }
});
// Cron Job Payment
export const cronJobPayment = async () => {
  try {
    const payments = await Payment.find({
      status: "pending",
      authority: { $nin: [null, ""] },
      createdAt: {
        $lt: new Date(Date.now() - 10 * 60 * 1000),
      },
    });

    for (const payment of payments) {
      const claimedPayment = await Payment.findOneAndUpdate(
        {
          _id: payment._id,
          status: "pending",
        },
        {
          $set: { status: "processing" },
        },
        { new: true },
      );

      if (!claimedPayment) continue;

      const decrementedVariants = [];

      try {
        const verify = await verifyPayment({
          amount: claimedPayment.amount,
          authority: claimedPayment.authority,
        });

        if (![100, 101].includes(verify?.data?.code)) {
          claimedPayment.status = "failed";
          claimedPayment.errorMessage =
            verify?.data?.message || "Payment verification failed.";

          await claimedPayment.save();
          continue;
        }

        const order = await Order.findById(claimedPayment.orderId);

        if (!order) {
          claimedPayment.status = "failed";
          claimedPayment.errorMessage =
            "Payment succeeded but order not found.";

          await claimedPayment.save();
          continue;
        }

        if (order.paymentStatus !== "pending") {
          if (order.paymentStatus === "paid") {
            claimedPayment.status = "paid";
            claimedPayment.refId = order.refId;
            claimedPayment.paidAt =
              claimedPayment.paidAt || new Date();
            claimedPayment.errorMessage = "";

            await claimedPayment.save();
          } else {
            claimedPayment.status = "failed";
            claimedPayment.errorMessage =
              "Payment succeeded but order cannot be processed.";

            await claimedPayment.save();
          }

          continue;
        }

        // Decrease stock
        for (const item of order.items) {
          if (item.variantSnapshot?.isMadeToOrder) continue;

          const variant = await ProductVariant.findOneAndUpdate(
            {
              _id: item.productVariantId,
              stock: { $gte: item.quantity },
            },
            {
              $inc: { stock: -item.quantity },
            },
            { new: true },
          );

          if (!variant) {
            throw new Error(
              `Insufficient stock for variant ${item.productVariantId}`,
            );
          }

          decrementedVariants.push({
            variantId: item.productVariantId,
            quantity: item.quantity,
          });
        }

        const refId = String(verify.data.ref_id);

        // Update order and save status history
        const orderUpdate = {
          $set: {
            paymentStatus: "paid",
            paymentId: claimedPayment._id,
            refId,
          },
        };

        if (order.status !== "confirmed") {
          orderUpdate.$set.status = "confirmed";

          orderUpdate.$push = {
            statusHistory: {
              from: order.status,
              to: "confirmed",
              changedBy: null,
              changedByRole: "system",
              changedAt: new Date(),
              note: "Payment successfully verified by cron job",
            },
          };
        }

        const updatedOrder = await Order.findOneAndUpdate(
          {
            _id: order._id,
            paymentStatus: "pending",
          },
          orderUpdate,
          { new: true },
        );

        if (!updatedOrder) {
          throw new Error("Order payment could not be completed.");
        }

        // Update payment
        claimedPayment.status = "paid";
        claimedPayment.refId = refId;
        claimedPayment.paidAt = new Date();
        claimedPayment.errorMessage = "";

        await claimedPayment.save();

        // Send payment success notification
        try {
          await createNotification({
            recipientId: order.userId,
            type: "payment_success",
            title: {
              fa: "پرداخت موفق",
              en: "Payment Successful",
            },
            message: {
              fa: "پرداخت سفارش شما با موفقیت انجام شد.",
              en: "Your order payment was successful.",
            },
            relatedId: order._id,
            relatedModel: "Order",
          });
        } catch (error) {
          console.error(
            "Payment success notification error:",
            error.message,
          );
        }

        // Register discount usage
        if (order.discountId) {
          try {
            const discount = await Discount.findById(order.discountId);

            if (discount) {
              discount.usedCount += 1;

              const userUsage = discount.userUsage.find(
                (item) =>
                  item.userId.toString() === order.userId.toString(),
              );

              if (userUsage) {
                userUsage.usedCount += 1;
              } else {
                discount.userUsage.push({
                  userId: order.userId,
                  usedCount: 1,
                });
              }

              await discount.save();
            }
          } catch (error) {
            console.error(
              "Discount usage error:",
              error.message,
            );
          }
        }
      } catch (error) {
        console.error(
          `Payment cron error for ${payment._id}:`,
          error.message,
        );

        const currentOrder = await Order.findById(payment.orderId);

        if (currentOrder?.paymentStatus !== "paid") {
          // Restore decreased stock
          for (const item of decrementedVariants) {
            await ProductVariant.updateOne(
              { _id: item.variantId },
              { $inc: { stock: item.quantity } },
            );
          }

          if (currentOrder) {
            claimedPayment.status = "pending";
          } else {
            claimedPayment.status = "failed";
          }
        } else {
          claimedPayment.status = "paid";
          claimedPayment.refId = currentOrder.refId;
          claimedPayment.paidAt =
            claimedPayment.paidAt || new Date();
        }

        claimedPayment.errorMessage = error.message;
        await claimedPayment.save();
      }
    }
  } catch (error) {
    console.error("Payment cron job error:", error.message);
  }
};
