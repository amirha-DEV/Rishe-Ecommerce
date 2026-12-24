import { Router } from "express";

import { create, getAll, getOne, reply, update, remove } from "./contactCn.js";

import isLogin from "../../Middleware/isLogin.js";

import {
  validateContactId,
  createContactValidator,
  getAllContactsValidator,
  replyContactValidator,
  updateContactValidator,
} from "./contactValidator.js";
import isAdmin from "../../Middleware/isAdmin.js";

const contactRouter = Router();

contactRouter.route("/").post(createContactValidator, create);

contactRouter.route("/").get(isLogin, isAdmin, getAllContactsValidator, getAll);

contactRouter
  .route("/:id")
  .get(isLogin, isAdmin, validateContactId, getOne)
  .delete(
    isLogin,
    isAdmin,
    validateContactId,
    remove,
  );

contactRouter
  .route("/:id/reply")
  .patch(
    isLogin,
    isAdmin,
    validateContactId,
    replyContactValidator,
    reply,
  );

contactRouter
  .route("/:id/status")
  .patch(
    isLogin,
    isAdmin,
    validateContactId,
    updateContactValidator,
    update,
  );

export default contactRouter;
