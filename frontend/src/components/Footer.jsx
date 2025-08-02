import React from "react"
import { Link } from "react-router-dom"
import "../styles/Footer.css"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Government Graduate College for Women</h3>
          <p>Department of Computer Science</p>
          <p>Sammundri, Pakistan</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About Us</Link>
            </li>
            <li>
              <Link to="/academics">Academics</Link>
            </li>
            <li>
              <Link to="/admissions">Admissions</Link>
            </li>
            <li>
              <Link to="/feedback">Feedback</Link>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: info@gccwsammundri.edu.pk</p>
          <p>Phone: +92-41-XXXXXXX</p>
          <p>Address: Sammundri, Faisalabad, Pakistan</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Government Graduate College for Women. All Rights Reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
