import { BadRequestError } from "../utils/error.js";
import validations from "../validation/validations.js";

class ValidationMiddleware {
  register(req, res, next) {
    const { error } = validations.registerSchema.validate(req.body);
    if (error) return next(new BadRequestError(400, error.details[0].message));
    return next();
  }

  createUser(req, res, next) {
    const { error } = validations.createUserSchema.validate(req.body);
    if (error) return next(new BadRequestError(400, error.details[0].message));
    return next();
  }

  login(req, res, next) {
    const { error } = validations.loginSchema.validate(req.body);
    if (error) return next(new BadRequestError(400, error.details[0].message));
    return next();
  }

  updateUser(req, res, next) {
    const { error } = validations.updateUserSchema.validate(req.body);
    if (error) return next(new BadRequestError(400, error.details[0].message));
    return next();
  }

  updateTransport(req, res, next) {
    const { error } = validations.updateTransportSchema.validate(req.body);
    if (error) return next(new BadRequestError(400, error.details[0].message));
    return next();
  }

  branch(req, res, next) {
    const { error } = validations.branchSchema.validate(req.body);
    if (error) return next(new BadRequestError(400, error.details[0].message));
    return next();
  }

  updateBranch(req, res, next) {
    const { error } = validations.updatebranchSchema.validate(req.body);
    if (error) return next(new BadRequestError(400, error.details[0].message));
    return next();
  }

  createTransport(req, res, next) {
    const { error } = validations.TransportSchema.validate(req.body);
    if (error) return next(new BadRequestError(400, error.details[0].message));
    return next();
  }
}

export default new ValidationMiddleware();
