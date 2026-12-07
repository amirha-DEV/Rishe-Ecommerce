import ApiFeatures, { catchAsync } from "vanta-api";
import Payment from "./paymentMd.js";

// Get All Payments
export const getAll = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Payment, req.query, req.role)
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate({
      path: "userId",
      select: "phoneNumber fullName",
    })
    .populate({
      path: "orderId",
      select: "orderNumber status finalPrice",
    });

  const result = await features.execute();

  return res.status(200).json(result);
});

// Get One Payment
export const getOne = catchAsync(async (req, res, next) => {
  const condition =
    req.role === "admin" || req.role === "superAdmin"
      ? { _id: req.params.id }
      : { $and: [{ userId: req.userId }, { _id: req.params.id }] };

  const features = new ApiFeatures(Payment, req.query, req.role)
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
      path: "orderId",
      select: "orderNumber status finalPrice",
    });

  const result = await features.execute();
  return res.status(200).json(result);
});

// Get Payment By Order
export const getOrderPayments = catchAsync(async (req, res, next) => {
  const features = new ApiFeatures(Payment, req.query, req.role)
    .addManualFilters(
      req.role === "admin" || req.role === "superAdmin"
        ? { orderId: req.params.orderId }
        : {
            $and: [{ orderId: req.params.orderId }, { userId: req.userId }],
          },
    )
    .filter()
    .sort()
    .limitFields()
    .paginate()
    .populate({
      path: "userId",
      select: "phoneNumber fullName",
    })
    .populate({
      path: "orderId",
      select: "orderNumber status finalPrice",
    });

  const result = await features.execute();

  return res.status(200).json(result);
});
