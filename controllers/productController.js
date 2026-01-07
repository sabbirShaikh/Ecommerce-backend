import PRODUCTS from "../models/productModel.js";
import cloudinary from "../config/cloudinary.js";
import { deleteFromCloudinary } from "../utils/cloudinary.js";


async function getProducts(req, res) {
  try {
    const products = await PRODUCTS.find().populate("category subCategory");
    return res.status(200).json({ success: true, products });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function getProductById(req, res) {
  try {
    const product = await PRODUCTS.findById(req.params.id).populate("category subCategory");
    return res.status(200).json({ success: true, product });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function addproduct(req, res) {
  try {
    const { title, description, price, category, subCategory, stock, images } = req.body;

    if (!title || !description || !price || !category || !subCategory || !stock || !images?.length) {
      return res.status(400).json({ success: false, message: "Provide all the fields!" });
    }

    const product = await PRODUCTS.create({ title, description, price, category, subCategory, stock, images });

    return res.status(201).json({ success: true, message: "Product added successfully.", product });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function deleteProduct(req, res) {
  try {
    const product = await PRODUCTS.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found!" });
    }
    //delete images from cloudinary
    for (const img of product.images) {
      await deleteFromCloudinary(img.public_id);
    }
    await product.deleteOne();

    return res.status(200).json({ success: true, message: "Product deleted successfully." });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function updateProduct(req, res) {
  try {
    const product = await PRODUCTS.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found!" });
    }

    //if images are updated, delete old ones
    if (req.body.images && req.body.images.length > 0) {
      for (const img of product.images) {
        await deleteFromCloudinary(img.public_id);
      }
      product.images = req.body.images;
    }

    Object.assign(product, req.body);
    await product.save();

    return res.status(200).json({ success: true, message: "Product updated successfully.", product });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
}

export { addproduct, getProductById, getProducts, deleteProduct, updateProduct, };
