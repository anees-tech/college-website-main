import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import path from "path"
import { fileURLToPath } from "url"
import { dirname } from "path"
import multer from "multer"

// Import routes
import authRoutes from "./routes/auth.routes.js"
import courseRoutes from "./routes/course.routes.js"
import episodeRoutes from "./routes/episode.routes.js"
import userRoutes from "./routes/user.routes.js"
import enrollmentRoutes from "./routes/enrollment.routes.js"
import onlineCourseRoutes from "./routes/onlineCourse.routes.js"

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Set up multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/videos/")
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname))
  },
})

const upload = multer({
  storage: storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB limit
  fileFilter: (req, file, cb) => {
    if (!file.originalname.match(/\.(mp4|mov|avi|wmv|flv|mkv)$/)) {
      return cb(new Error("Only video files are allowed!"))
    }
    cb(null, true)
  },
})

// Serve static files from uploads directory
app.use("/uploads", express.static(path.join(__dirname, "/uploads")))

// Connect to MongoDB
mongoose
  .connect("mongodb+srv://hamza:4321@cluster0.q1s2w8i.mongodb.net/collegeWebsite", {
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err))

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/courses", courseRoutes)
app.use("/api/episodes", episodeRoutes)
app.use("/api/users", userRoutes)
app.use("/api/enrollment", enrollmentRoutes)
app.use("/api/online-courses", onlineCourseRoutes)

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: err.message || "Something went wrong!" })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
