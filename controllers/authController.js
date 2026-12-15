import * as authService from "../service/authService.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { registerSchema } from "../validators/applicationValidator.js";
import crypto from "crypto";


 



export const register = async (req, res, next) => {
  const body = req.body;
  const result = registerSchema.safeParse(body);

  if (!result.success) {
    const err = new Error(result.error.issues[0].message);
    err.statusCode = 400;
    return next(err);
  }

  try {
    const existingUser = await authService.findUserByEmail(body.email);

    if (existingUser.rowCount > 0) {
      return res.status(409).json({
        message: "User is already registered"
      });
    }

    const hashedPassword = await bcrypt.hash(body.password, 10);
    await authService.createUser(body, hashedPassword);

    return res.status(201).json({
      message: "Account created successfully! Please sign in"
    });
  } catch (err) {
    return next(err);
  }
};

export const login = async (req, res, next) => {
  const body = req.body;
  const result = registerSchema.safeParse(body);

  if (!result.success) {
    const err = new Error(result.error.issues[0].message);
    err.statusCode = 400;
    return next(err);
  }

  try {
    const userData = await authService.findUserByEmail(body.email);

    if (userData.rowCount === 0) {
      return res.status(401).json({
        message: "Email is not registered"
      });
    }

    const user = userData.rows[0];
    const isMatch = await bcrypt.compare(body.password, user.user_password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Password is incorrect"
      });
    }

    const payload = {
      userId: user.user_id,
      token_version: user.token_version,
      role: user.role
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: "1h"
    });

    return res.status(200).json({
      message: "Logged in successfully",
      token
    });
  } catch (err) {
    return next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    const tokenHash = crypto
      .createHash("sha256")
      .update(req.token)
      .digest("hex");

    const expiresAt = new Date(req.user.exp * 1000);

    await authService.addToBlacklist(tokenHash, expiresAt);

    return res.status(200).json({
      message: "Logout successful"
    });
  } catch (err) {
    return next(err);
  }
};