import fs from "fs";
import { uploadToCloudinary } from "../libs/cloudinaryHelper.js";
import CloudinaryAssetModel from "../models/cloudinaryAsset.model.js";
import { cloudinary } from "../configs/cloudinary.js";
import mongoose from "mongoose";
import AnnouncementPostModel from "../models/announcementPost.model.js";
import LostAndFoundPostModel from "../models/lostAndFoundPost.model.js";
import EventPostModel from "../models/eventPost.model.js";

const announcementPostUpload = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  let publicId; // to clean up Cloudinary in catch
  try {
    const { description, department } = req.body;
    console.log(req?.userId || "no user id");

    //check if file is missing in req object
    if (!req.file) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: "File is required.",
        errorCode: "FILE_REQUIRED",
      });
    }

    // Destructure the request
    const { originalname: fileName, mimetype, size } = req.file;

    //upload to cloudinary
    const {
      url,
      publicId: uploadedPublicId,
      format, //jpg
      resource_type, //image
      downloadUrl,
    } = await uploadToCloudinary(req.file.path);
    publicId = uploadedPublicId;

    // Multer: Delete file from server storage
    try {
      fs.unlinkSync(req.file.path);
    } catch (unlinkErr) {
      console.warn("Failed to delete temp file:", unlinkErr.message);
    }

    //store the file url and public id and other metadata in database
    const [uploadedCloudinaryAsset] = await CloudinaryAssetModel.create(
      [
        {
          url,
          publicId,
          format,
          resource_type,
          mimetype,
          size,
          downloadUrl,
        },
      ],
      { session }
    );

    // Create Post and connect it with corresponding CloudinaryAsset
    const [newPost] = await AnnouncementPostModel.create(
      [
        {
          description: description || "description",
          department: department || "department",
          cloudinaryAssetId: uploadedCloudinaryAsset._id,
        },
      ],
      { session }
    );

    await session.commitTransaction();

    res.status(201).json({
      success: true,
      message: "Post uploaded successfully",
      data: newPost,
    });
  } catch (error) {
    console.log(error);
    await session.abortTransaction();

    //Cleanup Cloudinary asset if it was uploaded but DB failed
    if (publicId) {
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (cleanupErr) {
        console.error("Cloudinary cleanup failed:", cleanupErr.message);
      }
    }

    res.status(500).json({
      success: false,
      message: "Something went wrong",
      errorCode: "UPLOAD_FAILED",
      error: error.message,
    });
  } finally {
    session.endSession();
  }
};

export const getAnnouncementPost = async (req, res, next) => {
  try {
    const items = await AnnouncementPostModel.find({}).populate({
      path: "cloudinaryAssetId",
      select: "-publicId",
    });

    res.json({
      success: true,
      message: "posts fetched successfully",
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch posts",
      errorCode: "FETCH_FAILED",
      error: error.message,
    });
  }
};

const lostFoundPostUpload = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  let publicId; // to clean up Cloudinary in catch
  try {
    const { description, status, location } = req.body;
    console.log(req?.userId || "no user id");

    //check if file is missing in req object
    if (!req.file) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: "File is required.",
        errorCode: "FILE_REQUIRED",
      });
    }

    // Destructure the request
    const { originalname: fileName, mimetype, size } = req.file;

    //upload to cloudinary
    const {
      url,
      publicId: uploadedPublicId,
      format, //jpg
      resource_type, //image
      downloadUrl,
    } = await uploadToCloudinary(req.file.path);
    publicId = uploadedPublicId;

    // Multer: Delete file from server storage
    try {
      fs.unlinkSync(req.file.path);
    } catch (unlinkErr) {
      console.warn("Failed to delete temp file:", unlinkErr.message);
    }

    //store the file url and public id and other metadata in database
    const [uploadedCloudinaryAsset] = await CloudinaryAssetModel.create(
      [
        {
          url,
          publicId,
          format,
          resource_type,
          mimetype,
          size,
          downloadUrl,
        },
      ],
      { session }
    );

    // Create Post and connect it with corresponding CloudinaryAsset
    const [newPost] = await LostAndFoundPostModel.create(
      [
        {
          description,
          status,
          location,
          author: req.userId || "anonymouse",
          cloudinaryAssetId: uploadedCloudinaryAsset._id,
        },
      ],
      { session }
    );

    await session.commitTransaction();

    res.status(201).json({
      success: true,
      message: "Post uploaded successfully",
      data: newPost,
    });
  } catch (error) {
    console.log(error);
    await session.abortTransaction();

    //Cleanup Cloudinary asset if it was uploaded but DB failed
    if (publicId) {
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (cleanupErr) {
        console.error("Cloudinary cleanup failed:", cleanupErr.message);
      }
    }

    res.status(500).json({
      success: false,
      message: "Something went wrong",
      errorCode: "UPLOAD_FAILED",
      error: error.message,
    });
  } finally {
    session.endSession();
  }
};

export const getLostFoundPost = async (req, res, next) => {
  try {
    const items = await LostAndFoundPostModel.find({}).populate({
      path: "cloudinaryAssetId",
      select: "-publicId",
    });

    res.json({
      success: true,
      message: "posts fetched successfully",
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch posts",
      errorCode: "FETCH_FAILED",
      error: error.message,
    });
  }
};

const eventPostUpload = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  let publicId; // to clean up Cloudinary in catch
  try {
    const { description, date, location } = req.body;
    console.log(req?.userId || "no user id");

    //check if file is missing in req object
    if (!req.file) {
      await session.abortTransaction();
      return res.status(400).json({
        success: false,
        message: "File is required.",
        errorCode: "FILE_REQUIRED",
      });
    }

    // Destructure the request
    const { originalname: fileName, mimetype, size } = req.file;

    //upload to cloudinary
    const {
      url,
      publicId: uploadedPublicId,
      format, //jpg
      resource_type, //image
      downloadUrl,
    } = await uploadToCloudinary(req.file.path);
    publicId = uploadedPublicId;

    // Multer: Delete file from server storage
    try {
      fs.unlinkSync(req.file.path);
    } catch (unlinkErr) {
      console.warn("Failed to delete temp file:", unlinkErr.message);
    }

    //store the file url and public id and other metadata in database
    const [uploadedCloudinaryAsset] = await CloudinaryAssetModel.create(
      [
        {
          url,
          publicId,
          format,
          resource_type,
          mimetype,
          size,
          downloadUrl,
        },
      ],
      { session }
    );

    // Create Post and connect it with corresponding CloudinaryAsset
    const [newPost] = await EventPostModel.create(
      [
        {
          description,
          date,
          location,
          author: req.userId || "anonymouse",
          cloudinaryAssetId: uploadedCloudinaryAsset._id,
        },
      ],
      { session }
    );

    await session.commitTransaction();

    res.status(201).json({
      success: true,
      message: "Post uploaded successfully",
      data: newPost,
    });
  } catch (error) {
    console.log(error);
    await session.abortTransaction();

    //Cleanup Cloudinary asset if it was uploaded but DB failed
    if (publicId) {
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (cleanupErr) {
        console.error("Cloudinary cleanup failed:", cleanupErr.message);
      }
    }

    res.status(500).json({
      success: false,
      message: "Something went wrong",
      errorCode: "UPLOAD_FAILED",
      error: error.message,
    });
  } finally {
    session.endSession();
  }
};

export const getEventPost = async (req, res, next) => {
  try {
    const items = await EventPostModel.find({}).populate({
      path: "cloudinaryAssetId",
      select: "-publicId",
    });

    res.json({
      success: true,
      message: "posts fetched successfully",
      data: items,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch posts",
      errorCode: "FETCH_FAILED",
      error: error.message,
    });
  }
};

export const updateRsvp = async (req, res) => {
  try {
    const { id } = req.params;
    const { rsvp_action } = req.body;

    // Ensure the rsvp_action is valid
    const validActions = ["going", "interested", "notGoing"];
    if (!validActions.includes(rsvp_action)) {
      return res.status(400).json({
        success: false,
        message: "Invalid RSVP action provided.",
      });
    }

    // Use findByIdAndUpdate to atomically increment the correct field
    const updatedEvent = await EventPostModel.findByIdAndUpdate(
      id,
      { $inc: { [`rsvp.${rsvp_action}`]: 1 } },
      { new: true } // This option returns the modified document
    );

    if (!updatedEvent) {
      return res.status(404).json({
        success: false,
        message: "Event not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "RSVP updated successfully.",
      data: updatedEvent,
    });
  } catch (error) {
    console.error("Error updating RSVP:", error);
    res.status(500).json({
      success: false,
      message: "Something went wrong.",
    });
  }
};

export default {
  announcementPostUpload,
  getAnnouncementPost,
  lostFoundPostUpload,
  getLostFoundPost,
  eventPostUpload,
  getEventPost,
  updateRsvp,
};
