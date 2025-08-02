"use client"
import React, { useRef, useEffect } from "react"

import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { courseAPI, enrollmentAPI } from "../services/api"
import "../styles/Dashboard.css"

const Dashboard = () => {
  const { user } = useAuth()
  const [courses, setCourses] = useState([])
  const [enrolledCourses, setEnrolledCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [activeTab, setActiveTab] = useState("available")
  const [currentCourse, setCurrentCourse] = useState(null)
  const [currentEpisode, setCurrentEpisode] = useState(null)
  const videoRef = useRef(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)

        // Fetch available courses
        const coursesResponse = await courseAPI.getAllCourses()

        // Fetch enrolled courses if user is logged in
        if (user && user.id) {
          const enrolledResponse = await enrollmentAPI.getEnrolledCourses(user.id)

          // Filter out enrolled courses from available courses
          const enrolledCoursesData = enrolledResponse.data
          const availableCoursesData = coursesResponse.data.filter(
            (course) => !enrolledCoursesData.some((enrolled) => enrolled._id === course._id),
          )

          setCourses(availableCoursesData)
          setEnrolledCourses(enrolledCoursesData)
        } else {
          setCourses(coursesResponse.data)
        }

        setLoading(false)
      } catch (error) {
        setError(error.response?.data?.message || "Failed to fetch courses")
        setLoading(false)
      }
    }

    fetchData()
  }, [user])

  // Force video to reload when currentEpisode changes
  useEffect(() => {
    if (videoRef.current && currentEpisode) {
      videoRef.current.load()
      videoRef.current.play().catch((err) => {
        console.log("Auto-play prevented:", err)
      })
    }
  }, [currentEpisode])

  const enrollCourse = async (courseId) => {
    try {
      setError(null)
      await enrollmentAPI.enrollInCourse(user.id, courseId)

      // Update state after successful enrollment
      const courseToEnroll = courses.find((course) => course._id === courseId)
      if (courseToEnroll) {
        setEnrolledCourses([...enrolledCourses, courseToEnroll])
        setCourses(courses.filter((course) => course._id !== courseId))
      }
    } catch (error) {
      setError(error.response?.data?.message || "Failed to enroll in course")
    }
  }

  const startCourse = (course) => {
    setCurrentCourse(course)
    setCurrentEpisode(course.episodes[0])
  }

  const playEpisode = (episode) => {
    setCurrentEpisode(episode)
  }

  const closeVideoPlayer = () => {
    setCurrentCourse(null)
    setCurrentEpisode(null)
  }

  if (loading) {
    return (
      <div className="dashboard-page">
        <section className="dashboard-header">
          <h1>Student Dashboard</h1>
          <p>Welcome back, {user?.fullName || "Student"}!</p>
        </section>
        <div className="loading-container">
          <p>Loading courses...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="dashboard-page">
        <section className="dashboard-header">
          <h1>Student Dashboard</h1>
          <p>Welcome back, {user?.fullName || "Student"}!</p>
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
    <div className="dashboard-page">
      <section className="dashboard-header">
        <h1>Student Dashboard</h1>
        <p>Welcome back, {user?.fullName || "Student"}!</p>
      </section>

      {currentCourse && currentEpisode ? (
        <section className="video-player-section">
          <div className="video-player-header">
            <h2>
              {currentCourse.title} - {currentEpisode.title}
            </h2>
            <button className="close-button" onClick={closeVideoPlayer}>
              Close
            </button>
          </div>
          <div className="video-player-container">
            <video ref={videoRef} controls className="video-player">
              <source src={`http://localhost:5000${currentEpisode.videoUrl}`} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="episode-list">
            <h3>Episodes</h3>
            <ul>
              {currentCourse.episodes.map((episode) => (
                <li
                  key={episode._id}
                  className={currentEpisode._id === episode._id ? "active" : ""}
                  onClick={() => playEpisode(episode)}
                >
                  {episode.title}
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : (
        <section className="dashboard-tabs">
          <div className="tabs-container">
            <button
              className={`tab-button ${activeTab === "available" ? "active" : ""}`}
              onClick={() => setActiveTab("available")}
            >
              Available Courses
            </button>
            <button
              className={`tab-button ${activeTab === "enrolled" ? "active" : ""}`}
              onClick={() => setActiveTab("enrolled")}
            >
              My Courses
            </button>
          </div>

          <div className="tab-content">
            {activeTab === "available" && (
              <div className="available-courses-tab">
                <h2>Available Courses</h2>

                {courses.length > 0 ? (
                  <div className="courses-grid">
                    {courses.map((course) => (
                      <div className="course-card" key={course._id}>
                        <h3>{course.title}</h3>
                        <p className="course-instructor">Instructor: {course.instructor}</p>
                        <p className="course-description">{course.description}</p>
                        <div className="course-details">
                          <p>
                            <strong>Level:</strong> {course.level}
                          </p>
                          <p>
                            <strong>Episodes:</strong> {course.episodes.length}
                          </p>
                        </div>
                        <button className="enroll-button" onClick={() => enrollCourse(course._id)}>
                          Enroll Now
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>No available courses at the moment.</p>
                )}
              </div>
            )}

            {activeTab === "enrolled" && (
              <div className="enrolled-courses-tab">
                <h2>My Courses</h2>

                {enrolledCourses.length > 0 ? (
                  <div className="courses-grid">
                    {enrolledCourses.map((course) => (
                      <div className="course-card" key={course._id}>
                        <h3>{course.title}</h3>
                        <p className="course-instructor">Instructor: {course.instructor}</p>
                        <p className="course-description">{course.description}</p>
                        <div className="course-details">
                          <p>
                            <strong>Level:</strong> {course.level}
                          </p>
                          <p>
                            <strong>Episodes:</strong> {course.episodes.length}
                          </p>
                        </div>
                        <button className="start-course-button" onClick={() => startCourse(course)}>
                          Start Learning
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p>You are not enrolled in any courses yet. Check out the available courses!</p>
                )}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  )
}

export default Dashboard
