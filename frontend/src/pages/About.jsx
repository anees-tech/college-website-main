import React from "react"
import "../styles/About.css"
// import "../assets/college-image.jpg"
// import "../assets/faculty-image.jpg"

const About = () => {
  return (
    <div className="about-page">
      <section className="about-hero">
        <h1>About Us</h1>
        <p>Learn about our history, mission, and values</p>
      </section>

      <section className="about-section">
        <div className="about-content">
          <h2>Our History</h2>
          <p>
            Government Graduate College for Women, Sammundri was established in [year] with a vision to provide quality
            education to women in the region. The Department of Computer Science was later added to equip students with
            the knowledge and skills needed in the rapidly evolving field of technology.
          </p>
          <p>
            Over the years, we have grown to become a leading institution in computer education, producing graduates who
            excel in various sectors of the IT industry and academia.
          </p>
        </div>
        <div className="about-image">
          <img src={"/placeholder.svg"} alt="College building" />
        </div>
      </section>

      <section className="mission-section">
        <h2>Our Mission & Vision</h2>
        <div className="mission-cards">
          <div className="mission-card">
            <h3>Mission</h3>
            <p>
              To provide high-quality education in computer science that empowers women to become skilled professionals,
              innovative thinkers, and responsible citizens who contribute positively to society and the technological
              advancement of Pakistan.
            </p>
          </div>
          <div className="mission-card">
            <h3>Vision</h3>
            <p>
              To be recognized as a center of excellence in computer science education, producing graduates who are
              well-equipped to meet the challenges of the digital age and lead technological innovation in Pakistan and
              beyond.
            </p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <h2>Our Core Values</h2>
        <div className="values-container">
          <div className="value-card">
            <h3>Excellence</h3>
            <p>We strive for excellence in teaching, learning, and research.</p>
          </div>
          <div className="value-card">
            <h3>Innovation</h3>
            <p>We encourage innovative thinking and creative problem-solving.</p>
          </div>
          <div className="value-card">
            <h3>Integrity</h3>
            <p>We uphold the highest standards of integrity and ethical conduct.</p>
          </div>
          <div className="value-card">
            <h3>Inclusivity</h3>
            <p>We foster an inclusive environment that respects diversity.</p>
          </div>
        </div>
      </section>

      <section className="faculty-section">
        <div className="faculty-image">
          <img src={"/placeholder.svg"} alt="Faculty members" />
        </div>
        <div className="faculty-content">
          <h2>Our Faculty</h2>
          <p>
            Our department boasts a team of highly qualified and experienced faculty members who are dedicated to
            providing quality education and mentorship to our students. Our professors hold advanced degrees in various
            specializations of computer science and have extensive experience in both academia and industry.
          </p>
          <p>
            They are committed to staying updated with the latest developments in the field and incorporating them into
            their teaching to ensure that our students receive education that is relevant and up-to-date.
          </p>
        </div>
      </section>

      <section className="facilities-section">
        <h2>Our Facilities</h2>
        <div className="facilities-container">
          <div className="facility-card">
            <h3>Computer Labs</h3>
            <p>State-of-the-art computer labs equipped with the latest hardware and software.</p>
          </div>
          <div className="facility-card">
            <h3>Library</h3>
            <p>A comprehensive library with a vast collection of books, journals, and digital resources.</p>
          </div>
          <div className="facility-card">
            <h3>Lecture Halls</h3>
            <p>Modern lecture halls with multimedia facilities for an enhanced learning experience.</p>
          </div>
          <div className="facility-card">
            <h3>Internet Facility</h3>
            <p>High-speed internet access throughout the campus for research and learning.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
