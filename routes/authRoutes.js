import express from "express";
import * as authController from "../controllers/authController.js";
import authHandler from "../middleware/authHandler.js";
import authLimiter from "../middleware/rateLimitter.js";

export const registerRouter = express.Router();
export const authRouter = express.Router();

// Registration is public, but rate-limited
registerRouter.post("/register", authLimiter, authController.register);

// Login is public, but rate-limited
authRouter.post("/login", authLimiter, authController.login);

// Logout requires a valid token
authRouter.post("/logout", authHandler, authController.logout);