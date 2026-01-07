import SubCategory from "../models/subCategoryModel.js";
import { deleteFromCloudinary } from "../utils/cloudinary.js";

async function getSubCategories(req, res) {
  try {
    const subCategories = await SubCategory.find()
      .populate("category");

    return res.status(200).json({ success: true, subCategories });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function getSubCategoryById(req, res) {
  try {
    const subCategory = await SubCategory.findById(req.params.id)
      .populate("category");

    return res.status(200).json({ success: true, subCategory });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function addSubCategory(req, res) {
  try {
    const { name, category, image } = req.body;
    if (!name || !category || !image?.public_id || !image?.url) {
      return res.status(400).json({ success: false, message: "All fields are required!", });
    }
    const subCategory = await SubCategory.create({ name, category, image, });
    return res.status(201).json({ success: true, message: "Sub-category added successfully.", subCategory });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function updateSubCategory(req, res) {
  try {
    const subCategory = await SubCategory.findById(req.params.id);
    if (!subCategory) {
      return res.status(404).json({ success: false, message: "Sub-category not found!", });
    }
    if (req.body.image?.public_id) {
      await deleteFromCloudinary(subCategory.image.public_id);
      subCategory.image = req.body.image;
    }
    if (req.body.name) subCategory.name = req.body.name;
    if (req.body.category) subCategory.category = req.body.category;
    subCategory.isActive = req.body.isActive;
    await subCategory.save();
    return res.status(200).json({ success: true, message: "Sub-category updated successfully.", subCategory });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function deleteSubCategory(req, res) {
  try {
    const subCategory = await SubCategory.findById(req.params.id);
    if (!subCategory) {
      return res.status(404).json({ success: false, message: "Sub-category not found!" });
    }
    await deleteFromCloudinary(subCategory.image.public_id);
    await subCategory.deleteOne();
    return res.status(200).json({ success: true, message: "Sub-category deleted successfully." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export { addSubCategory, getSubCategories, getSubCategoryById, updateSubCategory, deleteSubCategory };
