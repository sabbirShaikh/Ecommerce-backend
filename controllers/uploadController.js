import cloudinary from "../config/cloudinary.js";

export const uploadImages = async (req, res) => {
  try {
    const files = req.files;

    const uploadResults = await Promise.all(
      files.map((file) =>
        cloudinary.uploader.upload(
          `data:${file.mimetype};base64,${file.buffer.toString("base64")}`
        )
      )
    );

    const images = uploadResults.map((r) => ({
      public_id: r.public_id,
      url: r.secure_url,
    }));

    res.status(200).json({ images });
  } catch (err) {
    console.error("Cloudinary error:", err);
    res.status(500).json({ message: err.message });
  }
};
