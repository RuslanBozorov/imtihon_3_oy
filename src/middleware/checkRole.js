import { ForbiddenError } from "../utils/error.js";

export const checkRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ForbiddenError(401, "Token kerak"));
    }

    if (!roles.includes(req.user.role)) {
      return next(new ForbiddenError(403, "Sizda buning uchun ruxsat yo'q"));
    }
    next();
  };
};
