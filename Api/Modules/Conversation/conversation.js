import { Router } from "express";

import isLogin from "../../Middleware/isLogin.js";
import isAdmin from "../../Middleware/isAdmin.js";

import {
  assign,
  create,
  getAll,
  getOne,
  open,
  close,
} from "./conversationCn.js";

import {
  assignConversationValidator,
  conversationIdValidator,
  createConversationValidator,
} from "./conversationValidator.js";
import messageRouter from "../Message/message.js";

const conversationRouter = Router();

conversationRouter
  .route("/")
  .get(isLogin, getAll)
  .post(isLogin, createConversationValidator, create);
conversationRouter.use("/:conversationId/messages", messageRouter);

conversationRouter.route("/:id").get(isLogin, conversationIdValidator, getOne);

conversationRouter
  .route("/:id/open")
  .patch(isLogin, isAdmin, conversationIdValidator, open);

conversationRouter
  .route("/:id/close")
  .patch(isLogin, isAdmin, conversationIdValidator, close);

conversationRouter
  .route("/:id/assign")
  .patch(isLogin, isAdmin, assignConversationValidator, assign);

export default conversationRouter;
