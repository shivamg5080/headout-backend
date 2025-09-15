import mongoose from "mongoose";
import { cloudinary } from "../configs/cloudinary.js";
import CloudinaryAssetModel from "./cloudinaryAsset.model.js";

const eventPostModelSchema = new mongoose.Schema(
  {
    description: { type: String, required: true, trim: true },
    location: { type: String, required: true },
    date: { type: Date, required: true },
    rsvp: {
      going: { type: Number, default: 0 },
      interested: { type: Number, default: 0 },
      notGoing: { type: Number, default: 0 },
    },
    author: { type: String, required: true },
    cloudinaryAssetId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CloudinaryAsset",
      default: null,
    },
  },
  { timestamps: true }
);

const EventPostModel = mongoose.model("eventPost", eventPostModelSchema);
export default EventPostModel;
