"use client"

import React from "react"
import { useState } from "react"
import "../styles/Feedback.css"

const Feedback = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    rating: "5",
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, this would be an API call to submit feedback
    console.log("Feedback submitted:", formData)
    setSubmitted(true)

    // Reset form after submission
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      rating: "5",
    })
  }

  return (
    <div className="feedback-page">
      <section className="feedback-hero">
        <h1>Feedback</h1>
        <p>We value your feedback to improve our services</p>
      </section>

      <section className="feedback-content">
        <div className="feedback-info">
          <h2>Your Opinion Matters</h2>
          <p>
            At Government Graduate College for Women, Department of Computer Science, we are committed to providing the
            best educational experience for our students. Your feedback helps us identify areas where we can improve and
            enhance our services.
          </p>
          <p>
            Whether you have suggestions, concerns, or compliments, we want to hear from you. Please take a moment to
            fill out the feedback form, and we will carefully consider your input.
          </p>

          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>
              <strong>Address:</strong> Government Graduate College for Women, Sammundri, Faisalabad, Pakistan
            </p>
            <p>
              <strong>Email:</strong> info@gccwsammundri.edu.pk
            </p>
            <p>
              <strong>Phone:</strong> +92-41-XXXXXXX
            </p>
          </div>
        </div>

        <div className="feedback-form-container">
          {submitted ? (
            <div className="feedback-success">
              <h2>Thank You for Your Feedback!</h2>
              <p>
                We appreciate you taking the time to share your thoughts with us. Your feedback has been submitted
                successfully.
              </p>
              <button className="submit-another-button" onClick={() => setSubmitted(false)}>
                Submit Another Feedback
              </button>
            </div>
          ) : (
            <>
              <h2>Feedback Form</h2>
              <form className="feedback-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="rating">Rate Your Experience *</label>
                  <div className="rating-container">
                    <div className="rating-options">
                      <input
                        type="radio"
                        id="rating-1"
                        name="rating"
                        value="1"
                        checked={formData.rating === "1"}
                        onChange={handleChange}
                      />
                      <label htmlFor="rating-1">1</label>

                      <input
                        type="radio"
                        id="rating-2"
                        name="rating"
                        value="2"
                        checked={formData.rating === "2"}
                        onChange={handleChange}
                      />
                      <label htmlFor="rating-2">2</label>

                      <input
                        type="radio"
                        id="rating-3"
                        name="rating"
                        value="3"
                        checked={formData.rating === "3"}
                        onChange={handleChange}
                      />
                      <label htmlFor="rating-3">3</label>

                      <input
                        type="radio"
                        id="rating-4"
                        name="rating"
                        value="4"
                        checked={formData.rating === "4"}
                        onChange={handleChange}
                      />
                      <label htmlFor="rating-4">4</label>

                      <input
                        type="radio"
                        id="rating-5"
                        name="rating"
                        value="5"
                        checked={formData.rating === "5"}
                        onChange={handleChange}
                      />
                      <label htmlFor="rating-5">5</label>
                    </div>
                    <div className="rating-labels">
                      <span>Poor</span>
                      <span>Excellent</span>
                    </div>
                  </div>
                </div>

                <div className="form-submit">
                  <button type="submit" className="submit-button">
                    Submit Feedback
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </section>
    </div>
  )
}

export default Feedback
