import { Router } from "express";
import { create, getAll } from "./messageCn.js";

import isLogin from "../../Middleware/isLogin.js";
import { createMessageValidator, messageConversationIdValidator } from "./messageValidator.js";

const messageRouter = Router({ mergeParams: true });

messageRouter
  .route("/")
  .get(isLogin, messageConversationIdValidator, getAll)
  .post(isLogin, createMessageValidator, create);

export default messageRouter;
