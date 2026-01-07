import CATEGORY from "../models/categoryModel.js";
import cloudinary from "../config/cloudinary.js";
import { deleteFromCloudinary } from "../utils/cloudinary.js";

async function getCategories(req, res) {
  try {
    const categories = await CATEGORY.find();
    return res.status(200).json({ success: true, categories });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function getCategoryById(req, res) {
  try {
    const category = await CATEGORY.findById(req.params.id);
    return res.status(200).json({ success: true, category });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function addCategory(req, res) {
  try {
    const { name, image } = req.body;
    if (!name || !image?.public_id || !image?.url) {
      return res.status(400).json({ success: false, message: "All fields are required!" });
    }
    const category = await CATEGORY.create({ name, image });
    return res.status(201).json({ success: true, message: "Category added successfully.", category });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function deleteCategory(req, res) {
  try {
    const category = await CATEGORY.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found!" });
    }
    //delete image from cloudinary
    await deleteFromCloudinary(category.image.public_id);

    await category.deleteOne();

    return res.status(200).json({ success: true, message: "Category deleted successfully.", });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function updateCategory(req, res) {
  try {
    const category = await CATEGORY.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found!" });
    }
    //if image updated, delete old image
    if (req.body.image?.public_id) {
      await deleteFromCloudinary(category.image.public_id);
      category.image = req.body.image;
    }

    if (req.body.name) {
      category.name = req.body.name;
    }
    category.isActive = req.body.isActive;
    await category.save();

    return res.status(200).json({ success: true, message: "Category updated successfully.", category });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export { addCategory, getCategories, getCategoryById, updateCategory, deleteCategory };
