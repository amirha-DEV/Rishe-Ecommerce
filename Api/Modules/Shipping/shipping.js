import { Router } from "express";

import {
  getAllMethods,
  getOneMethod,
  createMethod,
  updateMethod,
  removeMethod,
  create,
  getAll,
  getOne,
  update,
} from "./shippingCn.js";

import isLogin from "../../Middleware/isLogin.js";
import isAdmin from "../../Middleware/isAdmin.js";

import {
  createMethodValidator,
  updateMethodValidator,
  createShippingValidator,
  updateShippingValidator,
  shippingIdValidator,
  shippingMethodIdValidator,
} from "./shippingValidator.js";

const shippingRouter = Router();

// Shipping Methods

shippingRouter.get("/methods", getAllMethods);

shippingRouter.get("/methods/:id", shippingMethodIdValidator, getOneMethod);

shippingRouter.post("/methods", isAdmin, createMethodValidator, createMethod);

shippingRouter.patch(
  "/methods/:id",
  isAdmin,
  updateMethodValidator,
  updateMethod,
);

shippingRouter.delete(
  "/methods/:id",
  isAdmin,
  shippingMethodIdValidator,
  removeMethod,
);

// Shipping

shippingRouter.get("/", isLogin, getAll);

shippingRouter.get("/:id", isLogin, shippingIdValidator, getOne);

shippingRouter.post("/", isAdmin, createShippingValidator, create);

shippingRouter.patch(
  "/:id",
  isAdmin,
  shippingIdValidator,
  updateShippingValidator,
  update,
);

export default shippingRouter;
