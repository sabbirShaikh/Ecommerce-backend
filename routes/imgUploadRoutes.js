import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import { uploadImages } from "../controllers/uploadController.js";
import adminAuth from "../auth/adminAuth.js";

const imgUploadRouter = express.Router();

imgUploadRouter.post(
  "/",
  adminAuth,
  upload.array("images", 5),
  uploadImages
);

export default imgUploadRouter;
