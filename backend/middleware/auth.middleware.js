import jwt from "jsonwebtoken"
import { JWT_SECRET } from "../config/config.js"

// Authentication middleware
export const authMiddleware = (req, res, next) => {
  try {
    // Get token from header
    const token = req.header("Authorization")?.replace("Bearer ", "")

    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" })
    }

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET)

    // Add user info to request
    req.userId = decoded.userId
    req.userRole = decoded.role

    next()
  } catch (error) {
    res.status(401).json({ message: "Token is not valid" })
  }
}

// Admin middleware
export const adminMiddleware = (req, res, next) => {
  if (req.userRole !== "admin") {
    return res.status(403).json({ message: "Access denied, admin only" })
  }
  next()
}
