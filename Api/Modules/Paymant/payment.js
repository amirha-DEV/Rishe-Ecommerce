import { Router } from "express";

import { getAll, getOne, getOrderPayments } from "./paymentCn.js";

import {
  paymentIdValidator,
  orderPaymentsValidator,
} from "./paymentValidator.js";
import isAdmin from "../../Middleware/isAdmin.js";

const paymentRouter = Router();

// Get all payments
paymentRouter.route("/").get(isAdmin, getAll);

// Get payments by order
paymentRouter
  .route("/order/:orderId")
  .get(orderPaymentsValidator, getOrderPayments);

// Get one payment
paymentRouter.route("/:id").get(paymentIdValidator, getOne);

export default paymentRouter;
