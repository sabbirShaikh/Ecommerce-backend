import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    image: {
      public_id: { type: String, required: true },
      url: { type: String, required: true },
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const CATEGORY = mongoose.model("Category", categorySchema);

export default CATEGORY;
