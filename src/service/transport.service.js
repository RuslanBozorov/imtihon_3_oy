import transportsModel from "../models/transports.model.js";
import branchesModel from "../models/branches.model.js";
import {
  BadRequestError,
  InternalServerError,
  NotFoundError,
} from "../utils/error.js";
import { extname, join } from "path";

class TransportService {
  async addTransport(req) {
    console.log(req.body);

    if (!req.files || !req.files.img) {
      throw new BadRequestError(400, "Rasm yuklang");
    }

    const { img } = req.files;

    const fileName = new Date().getTime() + extname(img.name);
    const allowedExtensions = [".jpeg", ".png", ".jpg"];

    if (!allowedExtensions.includes(extname(img.name).toLowerCase())) {
      throw new BadRequestError(400, "Noto'g'ri fayl formati!");
    }

    const branch = await branchesModel.findById(req.body.branch);
    if (!branch) {
      throw new BadRequestError(400, "Filial topilmadi!");
    }

    const transport = await transportsModel.create({
      ...req.body,
      img: fileName,
    });

    try {
      await img.mv(join(process.cwd(), "src", "uploads", "picture", fileName));
    } catch (err) {
      throw new InternalServerError(500, "Faylni saqlashda xatolik");
    }

    return transport;
  }

  async updateTransport(id, body) {
    const change = await transportsModel.findByIdAndUpdate(id, body);

    if (!change) {
      throw new NotFoundError(404, "Transport topilmadi!");
    }

    return change;
  }

  async allTransports() {
    const transports = await transportsModel.find().populate("branch");

    if (transports.length === 0) {
      throw new NotFoundError(404, "Transportlar mavjud emas");
    }

    return transports;
  }

  async singleTransport(id) {
    const transport = await transportsModel.findById(id).populate("branch");

    if (!transport) {
      throw new NotFoundError(404, "Transport mavjud emas");
    }

    return transport;
  }

  async deleteTransport(id) {
    const deleteT = await transportsModel.findByIdAndDelete(id);

    if (!deleteT) {
      throw new NotFoundError(404, "Transport topilmadi");
    }

    return deleteT;
  }
}

export default new TransportService();
