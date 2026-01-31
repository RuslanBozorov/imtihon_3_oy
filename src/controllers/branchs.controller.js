import branchService from "../service/branch.service.js";

class BranchController {
  async createBranch(req, res, next) {
    try {
      const data = await branchService.createBranch(req.body);

      return res.status(201).json({
        message: "Filial qo‘shildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateBranch(req, res, next) {
    try {
      const data = await branchService.updateBranch(req.params.id, req.body);

      return res.status(200).json({
        message: "Filial o‘zgartirildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async allBranchs(req, res, next) {
    try {
      const data = await branchService.allBranchs();

      return res.status(200).json({
        message: "Barcha filiallar",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async singleBranch(req, res, next) {
    try {
      const data = await branchService.singleBranch(req.params.id);

      return res.status(200).json({
        message: "Filial topildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteBranch(req, res, next) {
    try {
      const data = await branchService.deleteBranch(req.params.id);

      return res.status(200).json({
        message: "Filial o‘chirildi",
        result: data,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new BranchController();
