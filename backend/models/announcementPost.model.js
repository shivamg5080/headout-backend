import mongoose from "mongoose";
import { cloudinary } from "../configs/cloudinary.js";
import CloudinaryAssetModel from "./cloudinaryAsset.model.js";

const announcementPostModelSchema = new mongoose.Schema(
  {
    description: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true },
    cloudinaryAssetId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CloudinaryAsset",
      default: null,
    },
  },
  { timestamps: true }
);

const AnnouncementPostModel = mongoose.model(
  "announcementPost",
  announcementPostModelSchema
);
export default AnnouncementPostModel;
