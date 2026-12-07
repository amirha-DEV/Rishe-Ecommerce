import { Router } from "express";

import {
  getAll,
  getOne,
  update,
  payment,
  bankCallBack,
  checkPayment,
} from "./orderCn.js";

import isLogin from "../../Middleware/isLogin.js";
import isAdmin from "../../Middleware/isAdmin.js";

import {
  paymentValidator,
  checkPaymentValidator,
  updateOrderValidator,
  getOneOrderValidator,
} from "./orderValidator.js";

const orderRouter = Router();

// Payment routes
orderRouter.post("/payment", isLogin, paymentValidator, payment);

orderRouter.get("/verify-payment", bankCallBack);

orderRouter.post(
  "/check-payment",
  isLogin,
  checkPaymentValidator,
  checkPayment,
);

// Get all orders
orderRouter.get("/", isLogin, getAll);

// Get one order
orderRouter.get("/:id", isLogin, getOneOrderValidator, getOne);

// Update order
orderRouter.patch(
  "/:id",
  isAdmin,
  getOneOrderValidator,
  updateOrderValidator,
  update,
);

export default orderRouter;
