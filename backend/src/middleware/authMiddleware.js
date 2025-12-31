// middleware/authMiddleware.js
import jwt from "jsonwebtoken";

import User from "../models/User.js";
import createError from "../utils/createError.js";

export const protect = async (req, res, next) => {
  let token;

  // 1. Get token from headers
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return next(createError(401, "Not authorized, token missing"));
  }

  try {
    // 2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. Get user from database
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return next(createError(401, "User not found"));
    }

    // 4. Attach user to request
    req.user = user;
    next();
  } catch (err) {
    next(createError(401, "Not authorized, invalid token"));
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user?.role !== "admin") {
    return next(createError(403, "You are not allowed to perform this action"));
  }

  next();
};
