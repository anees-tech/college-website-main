import { User } from "../models/User.js"
import { Course } from "../models/Course.js"

// Enroll in a course
export const enrollInCourse = async (req, res, next) => {
  try {
    const { courseId } = req.body
    const userId = req.params.userId

    // Check if the requesting user is the same as the requested user
    if (req.userId !== userId) {
      return res.status(403).json({ message: "Not authorized" })
    }

    // Check if user and course exist
    const user = await User.findById(userId)
    const course = await Course.findById(courseId)

    if (!user || !course) {
      return res.status(404).json({ message: "User or course not found" })
    }

    // Check if user is already enrolled
    if (user.enrolledCourses.includes(courseId)) {
      return res.status(400).json({ message: "User already enrolled in this course" })
    }

    // Add course to user's enrolled courses
    user.enrolledCourses.push(courseId)
    await user.save()

    // Add user to course's students
    course.students.push(userId)
    await course.save()

    res.json({ message: "Enrolled successfully" })
  } catch (error) {
    next(error)
  }
}

// Get enrolled courses for a user
export const getEnrolledCourses = async (req, res, next) => {
  try {
    const userId = req.params.userId

    // Check if the requesting user is the same as the requested user or is an admin
    if (req.userId !== userId && req.userRole !== "admin") {
      return res.status(403).json({ message: "Not authorized" })
    }

    const user = await User.findById(userId).populate({
      path: "enrolledCourses",
      populate: {
        path: "episodes",
      },
    })

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.json(user.enrolledCourses)
  } catch (error) {
    next(error)
  }
}
