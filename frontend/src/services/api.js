import axios from "axios"

const API_URL = "http://localhost:5000/api"

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

// Add a request interceptor to add the auth token to requests
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem("user") || "{}")
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Auth API
export const authAPI = {
  register: (userData) => api.post("/auth/register", userData),
  login: (credentials) => api.post("/auth/login", credentials),
}

// Course API
export const courseAPI = {
  getAllCourses: () => api.get("/courses"),
  getCourseById: (id) => api.get(`/courses/${id}`),
  createCourse: (courseData) => api.post("/courses", courseData),
  updateCourse: (id, courseData) => api.put(`/courses/${id}`, courseData),
  deleteCourse: (id) => api.delete(`/courses/${id}`),
}

// Episode API
export const episodeAPI = {
  getEpisodeById: (id) => api.get(`/episodes/${id}`),
  createEpisode: (episodeData) => {
    const formData = new FormData()
    formData.append("title", episodeData.title)
    formData.append("courseId", episodeData.courseId)
    formData.append("videoFile", episodeData.videoFile)

    return api.post("/episodes", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    })
  },
  updateEpisode: (id, episodeData) => api.put(`/episodes/${id}`, episodeData),
  deleteEpisode: (id) => api.delete(`/episodes/${id}`),
}

// User API
export const userAPI = {
  getAllUsers: () => api.get("/users"),
  getUserById: (id) => api.get(`/users/${id}`),
  updateUser: (id, userData) => api.put(`/users/${id}`, userData),
  deleteUser: (id) => api.delete(`/users/${id}`),
}

// Enrollment API
export const enrollmentAPI = {
  enrollInCourse: (userId, courseId) => api.post(`/enrollment/${userId}/enroll`, { courseId }),
  getEnrolledCourses: (userId) => api.get(`/enrollment/${userId}/courses`),
}

export default api
