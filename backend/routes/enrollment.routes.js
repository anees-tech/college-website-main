import express from "express"
import { enrollInCourse, getEnrolledCourses } from "../controllers/enrollment.controller.js"
import { authMiddleware } from "../middleware/auth.middleware.js"

const router = express.Router()

// Enroll in a course
router.post("/:userId/enroll", authMiddleware, enrollInCourse)

// Get enrolled courses for a user
router.get("/:userId/courses", authMiddleware, getEnrolledCourses)

export default router
