import express from "express"
import {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse,
} from "../controllers/course.controller.js"
import { authMiddleware, adminMiddleware } from "../middleware/auth.middleware.js"

const router = express.Router()

// Get all courses
router.get("/", getAllCourses)

// Get course by ID
router.get("/:id", getCourseById)

// Create a new course (admin only)
router.post("/", [authMiddleware, adminMiddleware], createCourse)

// Update a course (admin only)
router.put("/:id", [authMiddleware, adminMiddleware], updateCourse)

// Delete a course (admin only)
router.delete("/:id", [authMiddleware, adminMiddleware], deleteCourse)

export default router
