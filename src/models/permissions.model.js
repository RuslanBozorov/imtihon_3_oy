import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    permissionModel: {
      type: String,
      enum: ["branch", "user", "transport", "permission"],
      default: "user",
      required: true,
    },
    action: {
      type: [String],
      enum: ["GET", "POST", "PUT", "DELETE"],
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("Permission", permissionSchema);
