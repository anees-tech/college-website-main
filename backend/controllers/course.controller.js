import { Course } from "../models/Course.js"
import { Episode } from "../models/Episode.js"

// Get all courses
export const getAllCourses = async (req, res, next) => {
  try {
    const courses = await Course.find().populate("episodes")
    res.json(courses)
  } catch (error) {
    next(error)
  }
}

// Get course by ID
export const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id).populate("episodes")

    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }

    res.json(course)
  } catch (error) {
    next(error)
  }
}

// Create a new course
export const createCourse = async (req, res, next) => {
  try {
    const { title, instructor, description, level } = req.body

    const course = new Course({
      title,
      instructor,
      description,
      level,
    })

    await course.save()

    res.status(201).json(course)
  } catch (error) {
    next(error)
  }
}

// Update a course
export const updateCourse = async (req, res, next) => {
  try {
    const { title, instructor, description, level } = req.body

    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { title, instructor, description, level },
      { new: true },
    )

    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }

    res.json(course)
  } catch (error) {
    next(error)
  }
}

// Delete a course
export const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)

    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }

    // Delete all episodes associated with this course
    await Episode.deleteMany({ course: req.params.id })

    // Delete the course
    await Course.findByIdAndDelete(req.params.id)

    res.json({ message: "Course deleted successfully" })
  } catch (error) {
    next(error)
  }
}
