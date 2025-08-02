import bcrypt from "bcryptjs"
import { User } from "../models/User.js"
import { generateToken } from "../utils/jwt.utils.js"

// Register a new user
export const register = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body

    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" })
    }

    // Create new user
    const hashedPassword = await bcrypt.hash(password, 10)
    const user = new User({
      fullName,
      email,
      password: hashedPassword,
      role: "student", // Default role
    })

    await user.save()

    res.status(201).json({ message: "User registered successfully" })
  } catch (error) {
    next(error)
  }
}

// Login user
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body

    // Find user
    const user = await User.findOne({ email })
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" })
    }

    // Generate JWT token
    const token = generateToken(user._id, user.role)

    // Return user data (excluding password)
    const userData = {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      token,
    }

    res.json({ user: userData })
  } catch (error) {
    next(error)
  }
}
