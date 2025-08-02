import { Episode } from "../models/Episode.js"
import { Course } from "../models/Course.js"

// Get episode by ID
export const getEpisodeById = async (req, res, next) => {
  try {
    const episode = await Episode.findById(req.params.id)

    if (!episode) {
      return res.status(404).json({ message: "Episode not found" })
    }

    res.json(episode)
  } catch (error) {
    next(error)
  }
}

// Create a new episode
export const createEpisode = async (req, res, next) => {
  try {
    const { title, courseId } = req.body

    if (!req.file) {
      return res.status(400).json({ message: "No video file uploaded" })
    }

    const videoUrl = `/uploads/videos/${req.file.filename}`

    const episode = new Episode({
      title,
      course: courseId,
      videoUrl,
    })

    await episode.save()

    // Add episode to course
    await Course.findByIdAndUpdate(courseId, { $push: { episodes: episode._id } })

    res.status(201).json(episode)
  } catch (error) {
    next(error)
  }
}

// Update an episode
export const updateEpisode = async (req, res, next) => {
  try {
    const { title } = req.body

    const episode = await Episode.findByIdAndUpdate(req.params.id, { title }, { new: true })

    if (!episode) {
      return res.status(404).json({ message: "Episode not found" })
    }

    res.json(episode)
  } catch (error) {
    next(error)
  }
}

// Delete an episode
export const deleteEpisode = async (req, res, next) => {
  try {
    const episode = await Episode.findById(req.params.id)

    if (!episode) {
      return res.status(404).json({ message: "Episode not found" })
    }

    // Remove episode from course
    await Course.findByIdAndUpdate(episode.course, { $pull: { episodes: req.params.id } })

    // Delete the episode
    await Episode.findByIdAndDelete(req.params.id)

    res.json({ message: "Episode deleted successfully" })
  } catch (error) {
    next(error)
  }
}
