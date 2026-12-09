import Order from "../Order/orderMd.js";
import ApiFeatures, { catchAsync, HandleERROR } from "vanta-api";
import { Shipping, ShippingMethod } from "./shippingMd.js";

// Get All Methods
export const getAllMethods = catchAsync(async (req, res, next) => {
  const condition =
    req.role === "admin" || req.role === "superAdmin" ? {} : { isActive: true };

  const features = new ApiFeatures(ShippingMethod, req.query, req.role)
    .addManualFilters(condition)
    .filter()
    .sort()
    .limitFields()
    .paginate();

  const result = await features.execute();

  return res.status(200).json(result);
});

// Get One Method
export const getOneMethod = catchAsync(async (req, res, next) => {
  const condition =
    req.role === "admin" || req.role === "superAdmin"
      ? { _id: req.params.id }
      : { isActive: true, _id: req.params.id };

  const method = await ShippingMethod.findOne(condition);

  if (!method) {
    return next(new HandleERROR("روش ارسال مورد نظر پیدا نشد.", 404));
  }

  return res.status(200).json({
    success: true,
    data: method,
  });
});

// Create Method
export const createMethod = catchAsync(async (req, res, next) => {
  const method = await ShippingMethod.create(req.body);

  return res.status(201).json({
    success: true,
    message: "روش ارسال با موفقیت ساخته شد.",
    data: method,
  });
});

// Update Method
export const updateMethod = catchAsync(async (req, res, next) => {
  const method = await ShippingMethod.findByIdAndUpdate(
    req.params.id,
    {
      $set: req.body,
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!method) {
    return next(new HandleERROR("شیوه ارسال پیدا نشد.", 404));
  }

  return res.status(200).json({
    success: true,
    message: "شیوه ارسال با موفقیت بروزرسانی شد.",
    data: method,
  });
});

// Delete Method
export const removeMethod = catchAsync(async (req, res, next) => {
  const method = await ShippingMethod.findById(req.params.id);

  if (!method) {
    return next(new HandleERROR("شیوه ارسال پیدا نشد.", 404));
  }

  const usedMethod = await Shipping.findOne({
    shippingMethodId: method._id,
  });

  if (usedMethod) {
    return next(
      new HandleERROR(
        "این روش ارسال در مرسوله‌ها استفاده شده و قابل حذف نیست.",
        400,
      ),
    );
  }

  await ShippingMethod.findByIdAndDelete(method._id);

  return res.status(200).json({
    success: true,
    message: "روش ارسال با موفقیت حذف شد.",
  });
});




// Creaye
export const create = catchAsync(async (req, res, next) => {
  const { orderId, shippingMethodId } = req.body;

  const order = await Order.findById(orderId);

  if (!order) {
    return next(new HandleERROR("سفارش مورد نظر پیدا نشد", 404));
  }

  if (order.paymentStatus !== "paid") {
    return next(
      new HandleERROR("فقط سفارش های پرداخت شده قابل ارسال هستند", 400),
    );
  }

  const method = await ShippingMethod.findOne({
    _id: shippingMethodId,
    isActive: true,
  });

  if (!method) {
    return next(new HandleERROR("شیوه ارسال مورد نظر پیدا نشد", 404));
  }

  const existingShipping = await Shipping.findOne({ orderId });

  if (existingShipping) {
    return next(
      new HandleERROR("برای این سفارش قبلاً مرسوله ثبت شده است.", 400),
    );
  }

  const shipping = await Shipping.create({
    orderId,
    shippingMethodId,
    status: "pending",
  });

  return res.status(201).json({
    success: true,
    data: shipping,
    message: "مرسوله با موفقیت ایجاد شد.",
  });
});

// GetAll
export const getAll = catchAsync(async (req, res, next) => {
  const condition =
    req.role === "admin" || req.role === "superAdmin"
      ? {}
      : {
          orderId: {
            $in: await Order.find({ userId: req.userId }).distinct("_id"),
          },
        };

  const features = new ApiFeatures(Shipping, req.query, req.role)
    .addManualFilters(condition)
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate([{ path: "orderId" }, { path: "shippingMethodId" }]);

  const result = await features.execute();

  return res.status(200).json(result);
});

// Get One
export const getOne = catchAsync(async (req, res, next) => {
  const condition =
    req.role === "admin" || req.role === "superAdmin"
      ? { _id: req.params.id }
      : {
          _id: req.params.id,
          orderId: {
            $in: await Order.find({ userId: req.userId }).distinct("_id"),
          },
        };

  const shipping = await Shipping.findOne(condition).populate([
    { path: "orderId" },
    { path: "shippingMethodId" },
  ]);

  if (!shipping) {
    return next(new HandleERROR("مرسوله مورد نظر پیدا نشد.", 404));
  }

  return res.status(200).json({
    success: true,
    data: shipping,
  });
});

// Update
export const update = catchAsync(async (req, res, next) => {
  const shipping = await Shipping.findByIdAndUpdate(
    req.params.id,
    {
      $set: req.body,
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!shipping) {
    return next(new HandleERROR("مرسوله مورد نظر پیدا نشد.", 404));
  }

  return res.status(200).json({
    success: true,
    data: shipping,
    message: "اطلاعات مرسوله با موفقیت بروزرسانی شد.",
  });
});
