import { Router } from "express";

import { getCurrentRate, refreshRate } from "./currencyCn.js";

import { validateCurrencyQuery } from "./currencyValidator.js";
import isLogin from "../../Middleware/isLogin.js";
import isAdmin from "../../Middleware/isAdmin.js";



const currencyRouter = Router();

// Get Current USD Rate
currencyRouter.get("/", validateCurrencyQuery, getCurrentRate);

// Refresh USD Rate (Admin Only)
currencyRouter.post("/refresh", isLogin, isAdmin, refreshRate);

export default currencyRouter;
