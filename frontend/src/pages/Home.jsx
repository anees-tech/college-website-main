import React from "react"
import { Link } from "react-router-dom"
import "../styles/Home.css"
// import heroImage from "../assets/hero-image.jpg"

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Government Graduate College for Women</h1>
          <h2>Department of Computer Science</h2>
          <p>Empowering students with knowledge and skills in computer science education</p>
          <div className="hero-buttons">
            <Link to="/admissions" className="primary-button">
              Apply Now
            </Link>
            <Link to="/academics" className="secondary-button">
              Explore Courses
            </Link>
          </div>
        </div>
        <div className="hero-image">
          <img src={"/placeholder.svg"} alt="College campus" />
        </div>
      </section>

      <section className="features-section">
        <h2>Why Choose Us</h2>
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Quality Education</h3>
            <p>Comprehensive education in computer science with experienced faculty</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>Modern Facilities</h3>
            <p>State-of-the-art computer labs and learning resources</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌐</div>
            <h3>Online & Physical Classes</h3>
            <p>Flexible learning options to suit your schedule</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🚀</div>
            <h3>Career Support</h3>
            <p>Guidance and resources to help you succeed in your career</p>
          </div>
        </div>
      </section>

      <section className="courses-preview">
        <h2>Popular Courses</h2>
        <div className="courses-container">
          <div className="course-card">
            <h3>Web Development</h3>
            <p>Learn to build modern, responsive websites using HTML, CSS, and JavaScript</p>
            <Link to="/academics" className="course-link">
              Learn More
            </Link>
          </div>
          <div className="course-card">
            <h3>Database Management</h3>
            <p>Master database design, SQL, and database administration</p>
            <Link to="/academics" className="course-link">
              Learn More
            </Link>
          </div>
          <div className="course-card">
            <h3>Programming Fundamentals</h3>
            <p>Build a strong foundation in programming concepts and problem-solving</p>
            <Link to="/academics" className="course-link">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <h2>What Our Students Say</h2>
        <div className="testimonials-container">
          <div className="testimonial-card">
            <p>
              "The computer science program provided me with the skills and knowledge I needed to succeed in my career."
            </p>
            <h4>Tuba Ishaq</h4>
            <p className="student-info">Web Development Graduate</p>
          </div>
          <div className="testimonial-card">
            <p>
              "The faculty is extremely knowledgeable and supportive. They go above and beyond to help students
              succeed."
            </p>
            <h4>Rabia Hussain</h4>
            <p className="student-info">Database Management Student</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join our community of learners and take the first step towards a successful career in computer science</p>
        <Link to="/admissions" className="primary-button">
          Apply Now
        </Link>
      </section>
    </div>
  )
}

export default Home
