import express from "express"
import { getEpisodeById, createEpisode, updateEpisode, deleteEpisode } from "../controllers/episode.controller.js"
import { authMiddleware, adminMiddleware } from "../middleware/auth.middleware.js"
import { uploadMiddleware } from "../middleware/upload.middleware.js"

const router = express.Router()

// Get episode by ID
router.get("/:id", authMiddleware, getEpisodeById)

// Create a new episode (admin only)
router.post("/", [authMiddleware, adminMiddleware, uploadMiddleware.single("videoFile")], createEpisode)

// Update an episode (admin only)
router.put("/:id", [authMiddleware, adminMiddleware], updateEpisode)

// Delete an episode (admin only)
router.delete("/:id", [authMiddleware, adminMiddleware], deleteEpisode)

export default router
