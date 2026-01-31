import fs from "fs";
import { join } from "path";
import usersModel from "../models/users.model.js";
import { BadRequestError, NotFoundError } from "../utils/error.js";
import { sign } from "../utils/token.js";
import { hashPassword, comparePassword } from "../utils/bcrypt.js";

class UserService {
  async register(body) {
    let otps = fs.readFileSync(
      join(process.cwd(), "src", "database", "otp.json"),
      "utf-8",
    );
    otps = JSON.parse(otps) || [];

    const foundOtpIndex = otps.findIndex(
      (item) => item.email === body.email && item.otp == body.otp,
    );

    if (foundOtpIndex === -1) {
      throw new BadRequestError(400, "Tasdiqlash kodi xato!");
    }

    const currentOtp = otps[foundOtpIndex];
    if (new Date().getTime() > currentOtp.expire) {
      otps.splice(foundOtpIndex, 1);
      fs.writeFileSync(
        join(process.cwd(), "src", "database", "otp.json"),
        JSON.stringify(otps, null, 4),
      );
      throw new BadRequestError(400, "Kodning muddati o'tgan!");
    }

    otps.splice(foundOtpIndex, 1);
    fs.writeFileSync(
      join(process.cwd(), "src", "database", "otp.json"),
      JSON.stringify(otps, null, 4),
    );

    const userExists = await usersModel.findOne({ username: body.username });
    if (userExists) {
      throw new BadRequestError(400, "Bu nom mavjud!");
    }

    body.password = await hashPassword(body.password);

    const newUser = await usersModel.create(body);

    const accessToken = sign({ id: newUser._id });

    const user = await usersModel.findById(newUser._id);

    return { accessToken, user };
  }

  async login(username, password) {
    const user = await usersModel.findOne({ username });

    if (!user || !(await comparePassword(password, user.password))) {
      throw new BadRequestError(400, "Username yoki parol xato");
    }

    const accessToken = sign({ id: user._id });
    return { accessToken };
  }

  async allUsers() {
    const users = await usersModel.find().populate("branch");

    if (users.length === 0) {
      throw new NotFoundError(404, "Userlar mavjud emas");
    }

    return users;
  }

  async singleUser(id) {
    const user = await usersModel.findById(id).populate("branch");

    if (!user) {
      throw new NotFoundError(404, "User topilmadi");
    }

    return user;
  }

  async createUser(body) {
    const userExists = await usersModel.findOne({ username: body.username });
    if (userExists) {
      throw new BadRequestError(400, "User mavjud boshqa nom qo'ying!");
    }

    if (body.password) {
      body.password = await hashPassword(body.password);
    }

    const newUser = await usersModel.create(body);
    return newUser;
  }

  async updateUser(id, body) {
    if (body.password) {
      body.password = await hashPassword(body.password);
    }

    const updated = await usersModel.findByIdAndUpdate(id, body);

    if (!updated) {
      throw new NotFoundError(404, "User topilmadi");
    }

    return updated;
  }

  async deleteUser(id) {
    const deleted = await usersModel.findByIdAndDelete(id);

    if (!deleted) {
      throw new NotFoundError(404, "User topilmadi");
    }
    return deleted;
  }

  async ownInfo(userId) {
    const user = await usersModel.findById(userId).populate("branch");
    if (!user) {
      throw new NotFoundError(404, "User topilmadi");
    }
    return user;
  }
}

export default new UserService();
