"use client"
import React from "react"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import "../styles/Navbar.css"
// import logo from "../assets/logo.png"

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/">
            <img src={"/placeholder.svg"} alt="College Logo" />
            <h1>Government Graduate College for Women</h1>
            <h2>Department of Computer Science</h2>
          </Link>
        </div>

        <div className="mobile-menu-button" onClick={toggleMobileMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>

        <nav className={`navbar-links ${mobileMenuOpen ? "active" : ""}`}>
          <ul>
            <li>
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={() => setMobileMenuOpen(false)}>
                About Us
              </Link>
            </li>
            <li>
              <Link to="/academics" onClick={() => setMobileMenuOpen(false)}>
                Academics
              </Link>
            </li>
            <li>
              <Link to="/admissions" onClick={() => setMobileMenuOpen(false)}>
                Admissions
              </Link>
            </li>
            <li>
              <Link to="/online-courses" onClick={() => setMobileMenuOpen(false)}>
                Online Courses
              </Link>
            </li>
            <li>
              <Link to="/feedback" onClick={() => setMobileMenuOpen(false)}>
                Feedback
              </Link>
            </li>

            {user ? (
              <>
                <li>
                  <Link to={user.role === "admin" ? "/admin" : "/dashboard"} onClick={() => setMobileMenuOpen(false)}>
                    Dashboard
                  </Link>
                </li>
                <li>
                  <button className="logout-button" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    Login
                  </Link>
                </li>
                <li>
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)} className="register-button">
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
