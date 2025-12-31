// middleware/roleMiddleware.js
import createError from "../utils/createError.js";

export const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(
        createError(403, "You are not allowed to perform this action")
      );
    }
    next();
  };
};
