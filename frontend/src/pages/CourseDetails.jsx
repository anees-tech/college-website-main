import React, { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import { courseAPI } from "../services/api"
import "../styles/CourseDetails.css"

const CourseDetails = () => {
  const { id } = useParams()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCourseDetails = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await courseAPI.getCourseById(id)
        setCourse(response.data)
        setLoading(false)
      } catch (error) {
        setError("Failed to fetch course details. Please try again later.")
        setLoading(false)
      }
    }

    fetchCourseDetails()
  }, [id])

  if (loading) {
    return (
      <div className="course-details-page">
        <div className="loading-container">
          <p>Loading course details...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="course-details-page">
        <div className="error-container">
          <p>{error}</p>
          <Link to="/academics" className="back-button">
            Back to Academics
          </Link>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="course-details-page">
        <div className="error-container">
          <p>Course not found.</p>
          <Link to="/academics" className="back-button">
            Back to Academics
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="course-details-page">
      <section className="course-hero">
        <h1>{course.title}</h1>
        <p>Instructor: {course.instructor}</p>
      </section>

      <section className="course-content">
        <div className="course-info">
          <div className="course-description">
            <h2>Course Description</h2>
            <p>{course.description}</p>
          </div>

          <div className="course-meta">
            <div className="meta-item">
              <h3>Level</h3>
              <p>{course.level}</p>
            </div>
            <div className="meta-item">
              <h3>Episodes</h3>
              <p>{course.episodes ? course.episodes.length : 0} lessons</p>
            </div>
            <div className="meta-item">
              <h3>Students</h3>
              <p>{course.students ? course.students.length : 0} enrolled</p>
            </div>
          </div>
        </div>

        <div className="course-episodes">
          <h2>Course Content</h2>
          {course.episodes && course.episodes.length > 0 ? (
            <div className="episodes-list">
              {course.episodes.map((episode, index) => (
                <div className="episode-item" key={episode._id}>
                  <div className="episode-number">{index + 1}</div>
                  <div className="episode-info">
                    <h3>{episode.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p>No episodes available for this course yet.</p>
          )}
        </div>

        <div className="enrollment-section">
          <h2>Ready to Start Learning?</h2>
          <p>
            Enroll in this course to access all learning materials, interactive lessons, and join a community of
            learners.
          </p>
          <div className="enroll-actions">
            <Link to="/dashboard" className="enroll-button">
              Enroll Now
            </Link>
            <Link to="/academics" className="back-button">
              Back to Courses
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CourseDetails