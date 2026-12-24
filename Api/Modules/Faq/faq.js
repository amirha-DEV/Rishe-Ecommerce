import { Router } from "express";

import {
  getAll,
  getOne,
  getAllAdmin,
  create,
  update,
  remove,
} from "./faqCn.js";

import isLogin from "../../Middleware/isLogin.js";

import {
  validateFaqId,
  createFaqValidator,
  updateFaqValidator,
  getAllFaqsValidator,
  getAllAdminFaqsValidator,
} from "./faqValidator.js";
import isAdmin from "../../Middleware/isAdmin.js";

const faqRouter = Router();

faqRouter.route("/").get(getAllFaqsValidator, getAll);

faqRouter.route("/admin").get(
  isLogin,
  isAdmin,
  getAllAdminFaqsValidator,
  getAllAdmin,
);

faqRouter.route("/").post(isLogin, isAdmin, createFaqValidator, create);

faqRouter.route("/:id").get(validateFaqId, getOne);

faqRouter
  .route("/:id")
  .patch(isLogin, isAdmin, validateFaqId, updateFaqValidator, update)
  .delete(isLogin, isAdmin, validateFaqId, remove);

export default faqRouter;
