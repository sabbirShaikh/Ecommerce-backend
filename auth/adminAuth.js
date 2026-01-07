import jwt from 'jsonwebtoken'

async function adminAuth(req, res, next) {
  try {
    const authorization = req.headers.authorization;
    if (!authorization) {
      return res.status(401).json({ success: false, message: "Access token is not there, you can not access!" })
    }
    const token = authorization.split(" ")[1];
    const user = jwt.verify(token, process.env.SECRET_KEY);
    if (user.role !== "admin") {
      return res.status(401).json({ success: false, message: "You dont have access to this page!" })
    }
    next()
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || "Server side error!" })
  }
}

export default adminAuth;