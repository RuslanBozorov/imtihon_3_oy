import userService from "../service/user.service.js";

class UserController {
  async register(req, res, next) {
    try {
      const userAgent = req.headers["user-agent"];
      console.log(userAgent);

      const data = await userService.register(req.body);

      return res.status(201).json({
        message: "User register bo'ldi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const { username, password } = req.body;
      const data = await userService.login(username, password);

      return res.status(201).json({
        message: "User login qildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async allUsers(req, res, next) {
    try {
      const data = await userService.allUsers();

      return res.status(200).json({
        message: "Barcha userlar",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async singleUser(req, res, next) {
    try {
      const data = await userService.singleUser(req.params.id);

      return res.status(200).json({
        message: "User topildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async createUser(req, res, next) {
    try {
      const data = await userService.createUser(req.body);

      return res.status(201).json({
        message: "User yaratildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateUser(req, res, next) {
    try {
      const data = await userService.updateUser(req.params.id, req.body);

      return res.status(200).json({
        message: "User yangilandi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteUser(req, res, next) {
    try {
      const data = await userService.deleteUser(req.params.id);

      return res.status(200).json({
        message: "User o'chirildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async ownInfo(req, res, next) {
    try {
      const data = await userService.ownInfo(req.user._id);
      return res.status(200).json({
        message: "Sizning ma'lumotlaringiz",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new UserController();
