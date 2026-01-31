import branchesModel from "../models/branches.model.js";
import { NotFoundError } from "../utils/error.js";

class BranchService {
  async createBranch(body) {
    const branch = await branchesModel.create(body);

    if (!branch) {
      throw new NotFoundError(400, "Filial qo‘shilmadi");
    }

    return branch;
  }

  async updateBranch(id, body) {
    const updated = await branchesModel.findByIdAndUpdate(id, body);

    if (!updated) {
      throw new NotFoundError(404, "Filial topilmadi");
    }

    return updated;
  }

  async allBranchs() {
    const branches = await branchesModel.find();

    if (branches.length === 0) {
      throw new NotFoundError(404, "Filiallar mavjud emas");
    }

    return branches;
  }

  async singleBranch(id) {
    const branch = await branchesModel.findById(id);

    if (!branch) {
      throw new NotFoundError(404, "Filial topilmadi");
    }

    return branch;
  }

  async deleteBranch(id) {
    const deleted = await branchesModel.findByIdAndDelete(id);

    if (!deleted) {
      throw new NotFoundError(404, "Filial topilmadi");
    }

    return deleted;
  }
}

export default new BranchService();
