import express from "express"
import { getAllUsers, getUserById, updateUser, deleteUser } from "../controllers/user.controller.js"
import { authMiddleware, adminMiddleware } from "../middleware/auth.middleware.js"

const router = express.Router()

// Get all users (admin only)
router.get("/", [authMiddleware, adminMiddleware], getAllUsers)

// Get user by ID
router.get("/:id", authMiddleware, getUserById)

// Update a user
router.put("/:id", authMiddleware, updateUser)

// Delete a user (admin only)
router.delete("/:id", [authMiddleware, adminMiddleware], deleteUser)

export default router
