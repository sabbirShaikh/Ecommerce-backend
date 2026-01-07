import USER from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import CATEGORY from "../models/categoryModel.js";
import SUBCATEGORY from "../models/subCategoryModel.js";
import PRODUCTS from "../models/productModel.js";

async function adminSignin(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Provide all of the fields!" })
    }
    const isUser = await USER.findOne({ email });
    if (!isUser) {
      return res.status(409).json({ success: false, message: "No account are found on this email!" })
    }
    if (isUser.role !== "admin") {
      return res.status(401).json({ success: false, message: "You dont have access to this page!" })
    }
    const verifyPass = await bcrypt.compare(password, isUser.password);
    if (!verifyPass) {
      return res.status(400).json({ success: false, message: "Password is incorrect!" })
    }
    const payload = { id: isUser._id, role: isUser.role };
    const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1d" })
    return res.status(200).json({ success: true, message: `Hey ${isUser.name}, welcome back!`, token })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || "Server side error!" })
  }
}

async function getDashboardStats(req, res) {
  try {
    const [categories, subCategories, products] = await Promise.all([
      CATEGORY.countDocuments(),
      SUBCATEGORY.countDocuments(),
      PRODUCTS.countDocuments(),
    ]);

    return res.status(200).json({
      categories,
      subCategories,
      products,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Failed to fetch dashboard stats",
    });
  }
}

async function getAllUsers(req, res) {
  try {
    const users = await USER.find({ role: "user" })
    return res.status(200).json({ success: true, users })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || "Server side error!" })
  }
}

async function getSingleUser(req, res) {
  try {
    const userId = req.params.id;
    const user = await USER.findById(userId);
    return res.status(200).json({ success: true, user })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message.includes("Cast to ObjectId failed") ? "User not found!" : "Server side error!" })
  }
}

async function updateUser(req, res) {
  try {
    const userId = req.params.id;
    const user = await USER.findById(userId);
    user.isBlocked = !user.isBlocked;
    user.save()
    return res.status(200).json({ success: true })
  } catch (error) {
    console.log(error.message)
    return res.status(500).json({ success: false, message: error.message.includes("Cast to ObjectId failed") ? "User not found!" : "Server side error!" })
  }
}

async function deleteUser(req, res) {
  try {
    const userId = req.params.id;
    await USER.findByIdAndDelete(userId)
    return res.status(200).json({ success: true })
  } catch (error) {
    console.log(error.message)
    return res.status(500).json({ success: false, message: error.message.includes("Cast to ObjectId failed") ? "User not found!" : "Server side error!" })
  }
}

export { getAllUsers, adminSignin, getDashboardStats, getSingleUser, updateUser, deleteUser }