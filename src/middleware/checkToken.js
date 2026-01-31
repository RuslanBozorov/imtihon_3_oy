import { UnauthorizedError } from "../utils/error.js";
import { verify } from "../utils/token.js";
import usersModel from "../models/users.model.js";

export default async (req, res, next) => {
  try {
    const auth = req.headers.authorization;

    if (!auth) {
      throw new UnauthorizedError(401, "Token yuboring!");
    }

    const [type, token] = auth.split(" ");

    if (type !== "Bearer" || !token) {
      throw new UnauthorizedError(401, "Token formati xato!");
    }

    const data = verify(token);

    const user = await usersModel.findById(data.id);

    if (!user) {
      throw new UnauthorizedError(401, "User topilmadi!");
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return next(new UnauthorizedError(401, "Token muddati tugagan!"));
    }
    if (error.name === "JsonWebTokenError") {
      return next(new UnauthorizedError(401, "Token noto'g'ri!"));
    }
    next(error);
  }
};
