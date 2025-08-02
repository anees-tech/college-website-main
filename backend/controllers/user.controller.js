import { User } from "../models/User.js"

// Get all users
export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({ role: "student" }).select("-password")
    res.json(users)
  } catch (error) {
    next(error)
  }
}

// Get user by ID
export const getUserById = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("-password")

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    // Check if the requesting user is the same as the requested user or is an admin
    if (req.userId !== user._id.toString() && req.userRole !== "admin") {
      return res.status(403).json({ message: "Not authorized" })
    }

    res.json(user)
  } catch (error) {
    next(error)
  }
}

// Update a user
export const updateUser = async (req, res, next) => {
  try {
    const { fullName, email } = req.body

    // Check if the requesting user is the same as the requested user or is an admin
    if (req.userId !== req.params.id && req.userRole !== "admin") {
      return res.status(403).json({ message: "Not authorized" })
    }

    const user = await User.findByIdAndUpdate(req.params.id, { fullName, email }, { new: true }).select("-password")

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    res.json(user)
  } catch (error) {
    next(error)
  }
}

// Delete a user
export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)

    if (!user) {
      return res.status(404).json({ message: "User not found" })
    }

    await User.findByIdAndDelete(req.params.id)

    res.json({ message: "User deleted successfully" })
  } catch (error) {
    next(error)
  }
}
