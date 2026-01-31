import transportService from "../service/transport.service.js";

class TransportController {
  async createTransport(req, res, next) {
    try {
      const data = await transportService.addTransport(req);
      res.status(201).json({
        message: "Transport qo'shildi",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateTransport(req, res, next) {
    try {
      const data = await transportService.updateTransport(
        req.params.id,
        req.body,
      );
      res.status(200).json({
        message: "Transport o'zgartirildi",
        data,
      });
    } catch (error) {
      next(error);
    }
  }

  async allTransports(req, res, next) {
    try {
      const data = await transportService.allTransports();
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async singleTransport(req, res, next) {
    try {
      const data = await transportService.singleTransport(req.params.id);
      res.status(200).json(data);
    } catch (error) {
      next(error);
    }
  }

  async deleteTransport(req, res, next) {
    try {
      const data = await transportService.deleteTransport(req.params.id);
      res.status(200).json({
        message: "Transport o'chirildi",
        data,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new TransportController();
