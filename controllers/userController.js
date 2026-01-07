import USER from "../models/userModel.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

async function userSignup(req, res) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Provide all of the fields!" })
    }
    const isUser = await USER.findOne({ email });
    if (isUser) {
      return res.status(409).json({ success: false, message: "User with this email is already exist!" })
    }
    const hashPassword = await bcrypt.hash(password, 10);
    await USER.create({ name, email, password: hashPassword })
    return res.status(201).json({ success: true, message: `Hey ${name}, you have created your account successfully.` })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || "Server side error!" })
  }
}

async function userSignin(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Provide all of the fields!" })
    }
    const isUser = await USER.findOne({ email });
    if (!isUser) {
      return res.status(409).json({ success: false, message: "No account find on this email!" })
    }
    const verifyPass = await bcrypt.compare(password, isUser.password);
    if (!verifyPass) {
      return res.status(400).json({ success: false, message: "Password is incorrect!" })
    }
    const payload = { id: isUser._id, role:isUser.role };
    const token = jwt.sign(payload, process.env.SECRET_KEY, { expiresIn: "1d" })
    return res.status(200).json({ success: true, message: `Hey ${isUser.name}, welcome back!`,token })
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || "Server side error!" })
  }
}

export { userSignup, userSignin }