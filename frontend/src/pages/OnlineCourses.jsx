import React, { useState, useEffect } from "react"
import { courseAPI } from "../services/api"
import "../styles/OnlineCourses.css"

const OnlineCourses = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState("")
  const [messageType, setMessageType] = useState("")

  const [formData, setFormData] = useState({
    studentName: "",
    studentEmail: "",
    phoneNumber: "",
    courseId: "",
    platform: "",
    preferredTime: "",
    message: "",
  })

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const response = await courseAPI.getAllCourses()
      setCourses(response.data)
    } catch (error) {
      console.error("Error fetching courses:", error)
      setMessage("Error fetching courses")
      setMessageType("error")
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage("")

    try {
      const response = await fetch("http://localhost:5000/api/online-courses/request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(data.message)
        setMessageType("success")
        setFormData({
          studentName: "",
          studentEmail: "",
          phoneNumber: "",
          courseId: "",
          platform: "",
          preferredTime: "",
          message: "",
        })
      } else {
        setMessage(data.message || "Failed to submit request")
        setMessageType("error")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      setMessage("Failed to submit request. Please try again.")
      setMessageType("error")
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="loading">Loading courses...</div>
  }

  return (
    <div className="online-courses-container">
      <div className="hero-section">
        <h1>Online Course Request</h1>
        <p>Request personalized online sessions via Zoom or Google Meet</p>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit} className="online-course-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="studentName">Full Name *</label>
              <input
                type="text"
                id="studentName"
                name="studentName"
                value={formData.studentName}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="studentEmail">Email Address *</label>
              <input
                type="email"
                id="studentEmail"
                name="studentEmail"
                value={formData.studentEmail}
                onChange={handleInputChange}
                required
                placeholder="Enter your email address"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number *</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                required
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="courseId">Select Course *</label>
              <select
                id="courseId"
                name="courseId"
                value={formData.courseId}
                onChange={handleInputChange}
                required
              >
                <option value="">Choose a course</option>
                {courses.map((course) => (
                  <option key={course._id} value={course._id}>
                    {course.title} - {course.instructor}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="platform">Preferred Platform *</label>
              <select
                id="platform"
                name="platform"
                value={formData.platform}
                onChange={handleInputChange}
                required
              >
                <option value="">Select platform</option>
                <option value="zoom">Zoom</option>
                <option value="google-meet">Google Meet</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="preferredTime">Preferred Time *</label>
              <input
                type="text"
                id="preferredTime"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleInputChange}
                required
                placeholder="e.g., Weekdays 6-8 PM, Saturday mornings"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Additional Message (Optional)</label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              rows="4"
              placeholder="Any specific requirements or additional information..."
            ></textarea>
          </div>

          <div className="form-submit">
            <button type="submit" className="submit-btn" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Request"}
            </button>
          </div>
        </form>

        {message && (
          <div className={`message ${messageType}`}>
            <p>{message}</p>
          </div>
        )}
      </div>

      <div className="info-section">
        <div className="info-card">
          <h3>📹 Zoom Classes</h3>
          <p>High-quality video sessions with screen sharing, recording, and interactive features.</p>
        </div>
        <div className="info-card">
          <h3>🎥 Google Meet</h3>
          <p>Easy-to-join sessions with seamless integration and reliable connection.</p>
        </div>
        <div className="info-card">
          <h3>📧 Email Confirmation</h3>
          <p>You'll receive an email confirmation with meeting details once approved by our team.</p>
        </div>
      </div>
    </div>
  )
}

export default OnlineCourses
