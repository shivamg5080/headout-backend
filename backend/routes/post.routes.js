import express from "express";
import assetController from "../controllers/post.controller.js";
import multerUploadMiddleware, {
  multerErrorMiddleware,
} from "../middlewares/multer.middleware.js";
import { expressValidator } from "../middlewares/bodyValidator.middleware.js";
import { body } from "express-validator";

const router = express.Router();

// Upload announcement
router.post(
  "/announcement",
  multerUploadMiddleware.single("file"),
  multerErrorMiddleware,
  assetController.announcementPostUpload
);

//
router.get("/announcement", assetController.getAnnouncementPost);

// Upload lostfound
router.post(
  "/lostfound",
  multerUploadMiddleware.single("file"),
  multerErrorMiddleware,
  assetController.lostFoundPostUpload
);

//
router.get("/lostfound", assetController.getLostFoundPost);

// Upload event
router.post(
  "/event",
  multerUploadMiddleware.single("file"),
  multerErrorMiddleware,
  assetController.eventPostUpload
);

//
router.get("/event", assetController.getEventPost);

router.patch("/events/:id/rsvp", assetController.updateRsvp);

export default router;
