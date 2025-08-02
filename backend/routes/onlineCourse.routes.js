import express from "express"
import {
  createOnlineCourseRequest,
  getAllOnlineCourseRequests,
  updateRequestStatus,
  deleteOnlineCourseRequest,
} from "../controllers/onlineCourse.controller.js"
import { authMiddleware } from "../middleware/auth.middleware.js"

const router = express.Router()

// Public route - create online course request
router.post("/request", createOnlineCourseRequest)

// Admin routes - require authentication
router.get("/requests", authMiddleware, getAllOnlineCourseRequests)
router.put("/requests/:id/status", authMiddleware, updateRequestStatus)
router.delete("/requests/:id", authMiddleware, deleteOnlineCourseRequest)

export default router
