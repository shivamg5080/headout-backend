import mongoose from "mongoose";
import { cloudinary } from "../configs/cloudinary.js";
import CloudinaryAssetModel from "./cloudinaryAsset.model.js";

const lostAndFoundPostModelSchema = new mongoose.Schema(
  {
    description: { type: String, required: true, trim: true },
    status: { type: String, required: true, trim: true },
    location: { type: String, required: true },
    author: { type: String, required: true },
    cloudinaryAssetId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CloudinaryAsset",
      default: null,
    },
  },
  { timestamps: true }
);

const LostAndFoundPostModel = mongoose.model(
  "LostAndFoundPostModel",
  lostAndFoundPostModelSchema
);
export default LostAndFoundPostModel;
