import { Router } from "express";

import isLogin from "../../Middleware/isLogin.js";

import {
  create,
  getMyRequests,
  getOne,
  cancel,
  getAllAdmin,
  review,
  markReceived,
  refund,
  remove,
} from "./returnRefundCn.js";

import {
  createReturnRefundValidator,
  returnRefundIdValidator,
  getMyRequestsValidator,
  getAllAdminValidator,
  reviewReturnRefundValidator,
} from "./returnRefundValidator.js";
import isAdmin from "../../Middleware/isAdmin.js";

const returnRefundRouter = Router();

// User Routes
returnRefundRouter.post("/", isLogin, createReturnRefundValidator, create);

returnRefundRouter.get("/my", isLogin, getMyRequestsValidator, getMyRequests);

returnRefundRouter.patch(
  "/:id/cancel",
  isLogin,
  returnRefundIdValidator,
  cancel,
);

// Admin Routes
returnRefundRouter.get(
  "/admin",
  isLogin,
  isAdmin,
  getAllAdminValidator,
  getAllAdmin,
);

returnRefundRouter.patch(
  "/:id/review",
  isLogin,
  isAdmin,
  reviewReturnRefundValidator,
  review,
);

returnRefundRouter.patch(
  "/:id/received",
  isLogin,
  isAdmin,
  returnRefundIdValidator,
  markReceived,
);

returnRefundRouter.patch(
  "/:id/refund",
  isLogin,
  isAdmin,
  returnRefundIdValidator,
  refund,
);

returnRefundRouter.delete(
  "/:id",
  isLogin,
  isAdmin,
  returnRefundIdValidator,
  remove,
);

// User / Admin: Get One
returnRefundRouter.get("/:id", isLogin, returnRefundIdValidator, getOne);

export default returnRefundRouter;
