import Joi from "joi";
class Validations {
  registerSchema = Joi.object({
    branch: Joi.string().required(),
    username: Joi.string().alphanum().min(3).max(20).required(),
    email: Joi.string().email().required(),
    otp: Joi.number().required(),
    password: Joi.string()
      .pattern(new RegExp("^[a-zA-Z0-9]{6,20}$"))
      .required(),
    birthdate: Joi.date().required(),
    gender: Joi.string().valid("male", "female").required(),
    role: Joi.string(),
  });

  createUserSchema = Joi.object({
    branch: Joi.string().required(),
    username: Joi.string().alphanum().min(3).max(20).required(),
    email: Joi.string().email().required(),
    password: Joi.string()
      .pattern(new RegExp("^[a-zA-Z0-9]{6,20}$"))
      .required(),
    birthdate: Joi.date().required(),
    gender: Joi.string().valid("male", "female").required(),
  });

  updateUserSchema = Joi.object({
    branch: Joi.string(),
    username: Joi.string().alphanum().min(3).max(20),
    email: Joi.string().email(),
    password: Joi.string().pattern(new RegExp("^[a-zA-Z0-9]{6,20}$")),
    birthdate: Joi.date(),
    gender: Joi.string().valid("male", "female"),
  }).min(1);

  loginSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(20).required(),
    password: Joi.string().pattern(new RegExp("^[a-zA-Z0-9]{6,20}$")),
  });

  branchSchema = Joi.object({
    name: Joi.string().required(),
    time: Joi.string().required(),
    address: Joi.string().required(),
  });

  updatebranchSchema = Joi.object({
    name: Joi.string(),
    time: Joi.string(),
    address: Joi.string(),
  }).min(1);

  TransportSchema = Joi.object({
    branch: Joi.string().required(),
    model: Joi.string().required(),
    color: Joi.string().required(),
    price: Joi.string().required(),
  });

  updateTransportSchema = Joi.object({
    branch: Joi.string(),
    model: Joi.string(),
    color: Joi.string(),
    price: Joi.number(),
  }).min(1);
}

export default new Validations();
