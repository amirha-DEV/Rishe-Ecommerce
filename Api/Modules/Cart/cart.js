import { Router } from "express";
import { addItem, getOne, removeItem } from "./cartCn.js";

import { addItemValidator, removeItemValidator } from "./cartValidator.js";

const cartRouter = Router();

cartRouter.route("/").get(getOne);

cartRouter.route("/add").post(addItemValidator, addItem);

cartRouter.route("/remove").delete(removeItemValidator, removeItem);

export default cartRouter;
