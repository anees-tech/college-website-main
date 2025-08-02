"use client"
import React from "react"
import { useState, useEffect } from "react"
import { courseAPI } from "../services/api"
import "../styles/Academics.css"
import { Link } from "react-router-dom"

const Academics = () => {
  const [activeTab, setActiveTab] = useState("courses")
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch courses from backend
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await courseAPI.getAllCourses()
        setCourses(response.data)
        setLoading(false)
      } catch (error) {
        setError("Failed to fetch courses. Please try again later.")
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  // Keep the existing static data for programs and faculty
  const programs = [
    {
      id: 1,
      title: "Bachelor of Science in Computer Science",
      description:
        "A four-year undergraduate program covering all aspects of computer science, including programming, algorithms, databases, networking, and software engineering.",
      duration: "4 years",
      degreeType: "BS",
    },
    {
      id: 2,
      title: "Associate Degree in Information Technology",
      description: "A two-year program focusing on practical IT skills for quick entry into the job market.",
      duration: "2 years",
      degreeType: "AD",
    },
    {
      id: 3,
      title: "Diploma in Web Development",
      description: "A specialized diploma program focusing on web technologies and development practices.",
      duration: "1 year",
      degreeType: "Diploma",
    },
  ]

  const faculty = [
    {
      id: 1,
      name: "Dr. Aisha Khan",
      position: "Head of Department",
      specialization: "Artificial Intelligence, Machine Learning",
      education: "PhD in Computer Science, University of Lahore",
    },
    {
      id: 2,
      name: "Prof. Muhammad Ali",
      position: "Associate Professor",
      specialization: "Database Systems, Data Mining",
      education: "PhD in Information Technology, COMSATS University",
    },
    {
      id: 3,
      name: "Ms. Fatima Zahra",
      position: "Assistant Professor",
      specialization: "Web Development, Software Engineering",
      education: "MS in Computer Science, FAST University",
    },
    {
      id: 4,
      name: "Mr. Ahmed Hassan",
      position: "Lecturer",
      specialization: "Networking, Cybersecurity",
      education: "MS in Network Security, NUST",
    },
  ]

  return (
    <div className="academics-page">
      <section className="academics-hero">
        <h1>Academics</h1>
        <p>Explore our courses, programs, and faculty</p>
      </section>

      <section className="academics-tabs">
        <div className="tabs-container">
          <button
            className={`tab-button ${activeTab === "courses" ? "active" : ""}`}
            onClick={() => setActiveTab("courses")}
          >
            Courses
          </button>
          <button
            className={`tab-button ${activeTab === "programs" ? "active" : ""}`}
            onClick={() => setActiveTab("programs")}
          >
            Programs
          </button>
          <button
            className={`tab-button ${activeTab === "faculty" ? "active" : ""}`}
            onClick={() => setActiveTab("faculty")}
          >
            Faculty
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "courses" && (
            <div className="courses-tab">
              <h2>Our Courses</h2>
              <p>
                We offer a variety of courses designed to equip students with the knowledge and skills needed in the
                field of computer science.
              </p>

              {loading ? (
                <div className="loading-container">
                  <p>Loading courses...</p>
                </div>
              ) : error ? (
                <div className="error-container">
                  <p>{error}</p>
                </div>
              ) : (
                <div className="courses-grid">
                  {courses.length > 0 ? (
                    courses.map((course) => (
                      <div className="course-card" key={course._id}>
                        <h3>{course.title}</h3>
                        <p>{course.description}</p>
                        <div className="course-details">
                          <span>
                            <strong>Instructor:</strong> {course.instructor}
                          </span>
                          <span>
                            <strong>Level:</strong> {course.level}
                          </span>
                        </div>
                        <Link to={`/course/${course._id}`} className="course-button">
                          Learn More
                        </Link>
                      </div>
                    ))
                  ) : (
                    <p>No courses available at the moment.</p>
                  )}
                </div>
              )}
            </div>
          )}

          {activeTab === "programs" && (
            <div className="programs-tab">
              <h2>Our Programs</h2>
              <p>
                We offer comprehensive academic programs that prepare students for successful careers in the field of
                computer science.
              </p>

              <div className="programs-grid">
                {programs.map((program) => (
                  <div className="program-card" key={program.id}>
                    <h3>{program.title}</h3>
                    <p>{program.description}</p>
                    <div className="program-details">
                      <span>
                        <strong>Duration:</strong> {program.duration}
                      </span>
                      <span>
                        <strong>Degree Type:</strong> {program.degreeType}
                      </span>
                    </div>
                    <button className="program-button">Learn More</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "faculty" && (
            <div className="faculty-tab">
              <h2>Our Faculty</h2>
              <p>
                Our department boasts a team of highly qualified and experienced faculty members dedicated to providing
                quality education.
              </p>

              <div className="faculty-grid">
                {faculty.map((member) => (
                  <div className="faculty-card" key={member.id}>
                    <h3>{member.name}</h3>
                    <p className="faculty-position">{member.position}</p>
                    <div className="faculty-details">
                      <p>
                        <strong>Specialization:</strong> {member.specialization}
                      </p>
                      <p>
                        <strong>Education:</strong> {member.education}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Academics
