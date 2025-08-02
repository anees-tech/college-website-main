// JWT configuration
export const JWT_SECRET = process.env.JWT_SECRET || "your_jwt_secret_key"
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d"

// Database configuration
export const DB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/computer_college"

// Server configuration
export const PORT = process.env.PORT || 5000
