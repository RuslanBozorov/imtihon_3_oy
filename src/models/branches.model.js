import mongoose from "mongoose";
const branchesSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: true,
      required: true,
    },
    time: {
      type: String, //masalan ishxonaning vaqti bulishi mumkin 8:00 dan 20:00 gacha
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Branch", branchesSchema);
