"use client"
import React from "react"

import { useState, useEffect } from "react"
import { useAuth } from "../context/AuthContext"
import { courseAPI, episodeAPI, userAPI } from "../services/api"
import "../styles/AdminDashboard.css"

const AdminDashboard = () => {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState("courses")
  const [courses, setCourses] = useState([])
  const [students, setStudents] = useState([])
  const [onlineCourseRequests, setOnlineCourseRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [courseForm, setCourseForm] = useState({
    title: "",
    instructor: "",
    description: "",
    level: "Beginner",
  })
  const [episodeForm, setEpisodeForm] = useState({
    courseId: "",
    title: "",
    videoFile: null,
  })
  const [selectedCourse, setSelectedCourse] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)

        // Fetch courses, students, and online course requests
        const [coursesResponse, studentsResponse, onlineRequestsResponse] = await Promise.all([
          courseAPI.getAllCourses(),
          userAPI.getAllUsers(),
          fetch("http://localhost:5000/api/online-courses/requests", {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }).then((res) => res.json()),
        ])

        setCourses(coursesResponse.data)
        setStudents(studentsResponse.data)
        setOnlineCourseRequests(onlineRequestsResponse || [])
        setLoading(false)
      } catch (error) {
        setError(error.response?.data?.message || "Failed to fetch data")
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleCourseFormChange = (e) => {
    const { name, value } = e.target
    setCourseForm((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

  const handleEpisodeFormChange = (e) => {
    const { name, value, files } = e.target

    if (name === "videoFile" && files && files[0]) {
      setEpisodeForm((prevState) => ({
        ...prevState,
        videoFile: files[0],
      }))
    } else {
      setEpisodeForm((prevState) => ({
        ...prevState,
        [name]: value,
      }))
    }
  }

  const handleCourseSubmit = async (e) => {
    e.preventDefault()
    try {
      setError(null)
      const response = await courseAPI.createCourse(courseForm)

      // Add the new course to the state
      setCourses([...courses, response.data])

      // Reset form
      setCourseForm({
        title: "",
        instructor: "",
        description: "",
        level: "Beginner",
      })

      alert("Course added successfully!")
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create course")
      alert(`Error: ${error.response?.data?.message || "Failed to create course"}`)
    }
  }

  const handleEpisodeSubmit = async (e) => {
    e.preventDefault()
    try {
      setError(null)

      // Create the episode
      await episodeAPI.createEpisode(episodeForm)

      // Refresh courses to get the updated data
      const coursesResponse = await courseAPI.getAllCourses()
      setCourses(coursesResponse.data)

      // Update selected course if it's the one being modified
      if (selectedCourse && selectedCourse._id === episodeForm.courseId) {
        const updatedCourse = coursesResponse.data.find((c) => c._id === selectedCourse._id)
        setSelectedCourse(updatedCourse)
      }

      // Reset form
      setEpisodeForm({
        courseId: "",
        title: "",
        videoFile: null,
      })

      alert("Episode added successfully!")
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create episode")
      alert(`Error: ${error.response?.data?.message || "Failed to create episode"}`)
    }
  }

  const deleteCourse = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        setError(null)
        await courseAPI.deleteCourse(id)

        // Remove the course from the state
        setCourses(courses.filter((course) => course._id !== id))

        // If the deleted course is the selected one, reset it
        if (selectedCourse && selectedCourse._id === id) {
          setSelectedCourse(null)
          setActiveTab("courses")
        }
      } catch (error) {
        setError(error.response?.data?.message || "Failed to delete course")
        alert(`Error: ${error.response?.data?.message || "Failed to delete course"}`)
      }
    }
  }

  const deleteStudent = async (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      try {
        setError(null)
        await userAPI.deleteUser(id)

        // Remove the student from the state
        setStudents(students.filter((student) => student._id !== id))
      } catch (error) {
        setError(error.response?.data?.message || "Failed to delete student")
        alert(`Error: ${error.response?.data?.message || "Failed to delete student"}`)
      }
    }
  }

  const viewCourseDetails = async (courseId) => {
    try {
      setError(null)
      setLoading(true)

      // Get detailed course information
      const response = await courseAPI.getCourseById(courseId)
      setSelectedCourse(response.data)
      setActiveTab("course-details")
      setLoading(false)
    } catch (error) {
      setError(error.response?.data?.message || "Failed to fetch course details")
      setLoading(false)
    }
  }

  const deleteEpisode = async (courseId, episodeId) => {
    if (window.confirm("Are you sure you want to delete this episode?")) {
      try {
        setError(null)
        await episodeAPI.deleteEpisode(episodeId)

        // Refresh courses to get the updated data
        const coursesResponse = await courseAPI.getAllCourses()
        setCourses(coursesResponse.data)

        // Update selected course if it's the one being modified
        if (selectedCourse && selectedCourse._id === courseId) {
          const updatedCourse = coursesResponse.data.find((c) => c._id === courseId)
          setSelectedCourse(updatedCourse)
        }
      } catch (error) {
        setError(error.response?.data?.message || "Failed to delete episode")
        alert(`Error: ${error.response?.data?.message || "Failed to delete episode"}`)
      }
    }
  }

  // Online course request management functions
  const updateRequestStatus = async (requestId, status) => {
    try {
      setError(null)
      const response = await fetch(`http://localhost:5000/api/online-courses/requests/${requestId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ status }),
      })

      if (response.ok) {
        // Update the request in the state
        setOnlineCourseRequests((prev) =>
          prev.map((req) => (req._id === requestId ? { ...req, status } : req))
        )
        alert(`Request ${status} successfully!`)
      } else {
        throw new Error("Failed to update request status")
      }
    } catch (error) {
      setError("Failed to update request status")
      alert("Error: Failed to update request status")
    }
  }

  const deleteOnlineCourseRequest = async (requestId) => {
    if (window.confirm("Are you sure you want to delete this request?")) {
      try {
        setError(null)
        const response = await fetch(`http://localhost:5000/api/online-courses/requests/${requestId}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        })

        if (response.ok) {
          setOnlineCourseRequests((prev) => prev.filter((req) => req._id !== requestId))
          alert("Request deleted successfully!")
        } else {
          throw new Error("Failed to delete request")
        }
      } catch (error) {
        setError("Failed to delete request")
        alert("Error: Failed to delete request")
      }
    }
  }

  if (loading) {
    return (
      <div className="admin-dashboard-page">
        <section className="admin-dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.fullName || "Admin"}!</p>
        </section>
        <div className="loading-container">
          <p>Loading data...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="admin-dashboard-page">
        <section className="admin-dashboard-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome, {user?.fullName || "Admin"}!</p>
        </section>
        <div className="error-container">
          <p>Error: {error}</p>
          <button onClick={() => window.location.reload()} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-dashboard-page">
      <section className="admin-dashboard-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome, {user?.fullName || "Admin"}!</p>
      </section>

      <section className="admin-dashboard-overview">
        <div className="overview-card">
          <h3>Total Courses</h3>
          <p className="overview-value">{courses.length}</p>
        </div>
        <div className="overview-card">
          <h3>Total Students</h3>
          <p className="overview-value">{students.length}</p>
        </div>
        <div className="overview-card">
          <h3>Total Episodes</h3>
          <p className="overview-value">{courses.reduce((total, course) => total + course.episodes.length, 0)}</p>
        </div>
        <div className="overview-card">
          <h3>Online Requests</h3>
          <p className="overview-value">{onlineCourseRequests.length}</p>
        </div>
      </section>

      <section className="admin-dashboard-tabs">
        <div className="tabs-container">
          <button
            className={`tab-button ${activeTab === "courses" ? "active" : ""}`}
            onClick={() => setActiveTab("courses")}
          >
            Manage Courses
          </button>
          <button
            className={`tab-button ${activeTab === "students" ? "active" : ""}`}
            onClick={() => setActiveTab("students")}
          >
            Manage Students
          </button>
          <button
            className={`tab-button ${activeTab === "add-course" ? "active" : ""}`}
            onClick={() => setActiveTab("add-course")}
          >
            Add New Course
          </button>
          <button
            className={`tab-button ${activeTab === "add-episode" ? "active" : ""}`}
            onClick={() => setActiveTab("add-episode")}
          >
            Add New Episode
          </button>
          <button
            className={`tab-button ${activeTab === "online-requests" ? "active" : ""}`}
            onClick={() => setActiveTab("online-requests")}
          >
            Online Course Requests
          </button>
          {selectedCourse && (
            <button
              className={`tab-button ${activeTab === "course-details" ? "active" : ""}`}
              onClick={() => setActiveTab("course-details")}
            >
              Course Details
            </button>
          )}
        </div>

        <div className="tab-content">
          {activeTab === "courses" && (
            <div className="courses-tab">
              <h2>Manage Courses</h2>

              {courses.length > 0 ? (
                <div className="admin-table-container">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Instructor</th>
                        <th>Level</th>
                        <th>Students</th>
                        <th>Episodes</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map((course) => (
                        <tr key={course._id}>
                          <td>{course._id.substring(0, 8)}...</td>
                          <td>{course.title}</td>
                          <td>{course.instructor}</td>
                          <td>{course.level}</td>
                          <td>{course.students.length}</td>
                          <td>{course.episodes.length}</td>
                          <td>
                            <div className="action-buttons">
                              <button className="view-button" onClick={() => viewCourseDetails(course._id)}>
                                View
                              </button>
                              <button className="delete-button" onClick={() => deleteCourse(course._id)}>
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>No courses available.</p>
              )}
            </div>
          )}

          {activeTab === "students" && (
            <div className="students-tab">
              <h2>Manage Students</h2>

              {students.length > 0 ? (
                <div className="admin-table-container">
                  <table className="admin-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Registration No</th>
                        <th>Enrolled Courses</th>
                        <th>Join Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student) => (
                        <tr key={student._id}>
                          <td>{student._id.substring(0, 8)}...</td>
                          <td>{student.fullName}</td>
                          <td>{student.email}</td>
                          <td>{student.registrationNo || "N/A"}</td>
                          <td>{student.enrolledCourses.length}</td>
                          <td>{new Date(student.joinDate).toLocaleDateString()}</td>
                          <td>
                            <div className="action-buttons">
                              <button className="delete-button" onClick={() => deleteStudent(student._id)}>
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p>No students available.</p>
              )}
            </div>
          )}

          {activeTab === "add-course" && (
            <div className="add-course-tab">
              <h2>Add New Course</h2>

              <form className="admin-form" onSubmit={handleCourseSubmit}>
                <div className="form-group">
                  <label htmlFor="title">Course Title *</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={courseForm.title}
                    onChange={handleCourseFormChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="instructor">Instructor *</label>
                  <input
                    type="text"
                    id="instructor"
                    name="instructor"
                    value={courseForm.instructor}
                    onChange={handleCourseFormChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="description">Description *</label>
                  <textarea
                    id="description"
                    name="description"
                    value={courseForm.description}
                    onChange={handleCourseFormChange}
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="level">Level *</label>
                  <select id="level" name="level" value={courseForm.level} onChange={handleCourseFormChange} required>
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div className="form-submit">
                  <button type="submit" className="submit-button">
                    Add Course
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === "add-episode" && (
            <div className="add-episode-tab">
              <h2>Add New Episode</h2>

              <form className="admin-form" onSubmit={handleEpisodeSubmit}>
                <div className="form-group">
                  <label htmlFor="courseId">Select Course *</label>
                  <select
                    id="courseId"
                    name="courseId"
                    value={episodeForm.courseId}
                    onChange={handleEpisodeFormChange}
                    required
                  >
                    <option value="">Select a course</option>
                    {courses.map((course) => (
                      <option key={course._id} value={course._id}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="title">Episode Title *</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={episodeForm.title}
                    onChange={handleEpisodeFormChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="videoFile">Video File *</label>
                  <input
                    type="file"
                    id="videoFile"
                    name="videoFile"
                    accept="video/*"
                    onChange={handleEpisodeFormChange}
                    required
                  />
                </div>

                <div className="form-submit">
                  <button
                    type="submit"
                    className="submit-button"
                    disabled={!episodeForm.courseId || !episodeForm.title || !episodeForm.videoFile}
                  >
                    Add Episode
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === "course-details" && selectedCourse && (
            <div className="course-details-tab">
              <h2>{selectedCourse.title} - Course Details</h2>

              <div className="course-info">
                <p>
                  <strong>Instructor:</strong> {selectedCourse.instructor}
                </p>
                <p>
                  <strong>Description:</strong> {selectedCourse.description}
                </p>
                <p>
                  <strong>Level:</strong> {selectedCourse.level}
                </p>
                <p>
                  <strong>Students Enrolled:</strong> {selectedCourse.students.length}
                </p>
              </div>

              <div className="episodes-section">
                <h3>Episodes</h3>

                {selectedCourse.episodes.length > 0 ? (
                  <table className="episodes-table">
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Title</th>
                        <th>Video URL</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedCourse.episodes.map((episode) => (
                        <tr key={episode._id}>
                          <td>{episode._id.substring(0, 8)}...</td>
                          <td>{episode.title}</td>
                          <td>
                            <a
                              href={`http://localhost:5000${episode.videoUrl}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              View Video
                            </a>
                          </td>
                          <td>
                            <button
                              className="delete-button"
                              onClick={() => deleteEpisode(selectedCourse._id, episode._id)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p>No episodes available for this course.</p>
                )}
              </div>

              <div className="back-button-container">
                <button className="back-button" onClick={() => setActiveTab("courses")}>
                  Back to Courses
                </button>
              </div>
            </div>
          )}

          {activeTab === "online-requests" && (
            <div className="online-requests-tab">
              <h2>Online Course Requests</h2>

              {onlineCourseRequests.length > 0 ? (
                <table className="requests-table">
                  <thead>
                    <tr>
                      <th>Student Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Course</th>
                      <th>Platform</th>
                      <th>Preferred Time</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {onlineCourseRequests.map((request) => (
                      <tr key={request._id}>
                        <td>{request.studentName}</td>
                        <td>{request.studentEmail}</td>
                        <td>{request.phoneNumber}</td>
                        <td>{request.courseTitle}</td>
                        <td className="platform-cell">
                          <span className={`platform-badge ${request.platform}`}>
                            {request.platform === "zoom" ? "Zoom" : "Google Meet"}
                          </span>
                        </td>
                        <td>{request.preferredTime}</td>
                        <td>
                          <span className={`status-badge ${request.status}`}>
                            {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                          </span>
                        </td>
                        <td>{new Date(request.createdAt).toLocaleDateString()}</td>
                        <td className="actions-cell">
                          {request.status === "pending" && (
                            <>
                              <button
                                className="approve-button"
                                onClick={() => updateRequestStatus(request._id, "approved")}
                              >
                                Approve
                              </button>
                              <button
                                className="reject-button"
                                onClick={() => updateRequestStatus(request._id, "rejected")}
                              >
                                Reject
                              </button>
                            </>
                          )}
                          <button
                            className="delete-button"
                            onClick={() => deleteOnlineCourseRequest(request._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="no-requests">
                  <p>No online course requests found.</p>
                </div>
              )}

              {onlineCourseRequests.some((req) => req.message) && (
                <div className="requests-with-messages">
                  <h3>Requests with Additional Messages</h3>
                  {onlineCourseRequests
                    .filter((req) => req.message)
                    .map((request) => (
                      <div key={request._id} className="request-message-card">
                        <h4>{request.studentName} - {request.courseTitle}</h4>
                        <p><strong>Message:</strong> {request.message}</p>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default AdminDashboard
