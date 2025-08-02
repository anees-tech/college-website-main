"use client"
import React from "react"

import { useState } from "react"
import "../styles/Admissions.css"

const Admissions = () => {
  const [activeTab, setActiveTab] = useState("requirements")
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    program: "",
    education: "",
    address: "",
    message: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real application, you would send this data to your backend
    console.log("Form submitted:", formData)
    alert("Application submitted successfully! We will contact you soon.")
    // Reset form
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      program: "",
      education: "",
      address: "",
      message: "",
    })
  }

  return (
    <div className="admissions-page">
      <section className="admissions-hero">
        <h1>Admissions</h1>
        <p>Join our community of learners</p>
      </section>

      <section className="admissions-tabs">
        <div className="tabs-container">
          <button
            className={`tab-button ${activeTab === "requirements" ? "active" : ""}`}
            onClick={() => setActiveTab("requirements")}
          >
            Requirements
          </button>
          <button
            className={`tab-button ${activeTab === "process" ? "active" : ""}`}
            onClick={() => setActiveTab("process")}
          >
            Process
          </button>
          <button className={`tab-button ${activeTab === "fees" ? "active" : ""}`} onClick={() => setActiveTab("fees")}>
            Fees
          </button>
          <button
            className={`tab-button ${activeTab === "apply" ? "active" : ""}`}
            onClick={() => setActiveTab("apply")}
          >
            Apply Now
          </button>
        </div>

        <div className="tab-content">
          {activeTab === "requirements" && (
            <div className="requirements-tab">
              <h2>Admission Requirements</h2>

              <div className="requirements-section">
                <h3>Bachelor of Science in Computer Science</h3>
                <ul>
                  <li>Intermediate (HSSC) or equivalent with at least 60% marks</li>
                  <li>Mathematics as a compulsory subject in Intermediate</li>
                  <li>Passing the college entrance test</li>
                  <li>Interview performance</li>
                </ul>
              </div>

              <div className="requirements-section">
                <h3>Associate Degree in Information Technology</h3>
                <ul>
                  <li>Intermediate (HSSC) or equivalent with at least 50% marks</li>
                  <li>Passing the college entrance test</li>
                </ul>
              </div>

              <div className="requirements-section">
                <h3>Diploma in Web Development</h3>
                <ul>
                  <li>Matriculation or equivalent with at least 50% marks</li>
                  <li>Basic computer knowledge</li>
                </ul>
              </div>

              <div className="documents-section">
                <h3>Required Documents</h3>
                <ul>
                  <li>Completed application form</li>
                  <li>Attested copies of academic certificates and transcripts</li>
                  <li>Copy of CNIC or B-Form</li>
                  <li>Four recent passport-sized photographs</li>
                  <li>Character certificate from the last institution attended</li>
                  <li>Domicile certificate</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === "process" && (
            <div className="process-tab">
              <h2>Admission Process</h2>

              <div className="process-steps">
                <div className="process-step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h3>Application Submission</h3>
                    <p>
                      Fill out the online application form or obtain a physical form from the college admission office.
                      Submit the completed form along with all required documents before the deadline.
                    </p>
                  </div>
                </div>

                <div className="process-step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h3>Entrance Test</h3>
                    <p>
                      Eligible candidates will be required to take an entrance test that evaluates their aptitude and
                      knowledge in relevant subjects. The test schedule will be communicated via email and posted on the
                      college website.
                    </p>
                  </div>
                </div>

                <div className="process-step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h3>Interview</h3>
                    <p>
                      Candidates who qualify the entrance test will be called for an interview. The interview aims to
                      assess the candidate's motivation, communication skills, and suitability for the program.
                    </p>
                  </div>
                </div>

                <div className="process-step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h3>Merit List</h3>
                    <p>
                      A merit list will be prepared based on the candidate's academic record, entrance test score, and
                      interview performance. The list will be displayed on the college notice board and website.
                    </p>
                  </div>
                </div>

                <div className="process-step">
                  <div className="step-number">5</div>
                  <div className="step-content">
                    <h3>Fee Payment</h3>
                    <p>
                      Selected candidates must pay the admission fee within the specified deadline to secure their seat.
                      Failure to do so may result in the seat being offered to the next candidate on the waiting list.
                    </p>
                  </div>
                </div>

                <div className="process-step">
                  <div className="step-number">6</div>
                  <div className="step-content">
                    <h3>Orientation</h3>
                    <p>
                      Newly admitted students are required to attend the orientation program to familiarize themselves
                      with the college environment, faculty, and academic policies.
                    </p>
                  </div>
                </div>
              </div>

              <div className="important-dates">
                <h3>Important Dates</h3>
                <table className="dates-table">
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Application Submission Starts</td>
                      <td>June 1, 2024</td>
                    </tr>
                    <tr>
                      <td>Application Deadline</td>
                      <td>July 15, 2024</td>
                    </tr>
                    <tr>
                      <td>Entrance Test</td>
                      <td>July 25, 2024</td>
                    </tr>
                    <tr>
                      <td>Interview</td>
                      <td>August 5-10, 2024</td>
                    </tr>
                    <tr>
                      <td>Merit List Announcement</td>
                      <td>August 15, 2024</td>
                    </tr>
                    <tr>
                      <td>Fee Payment Deadline</td>
                      <td>August 25, 2024</td>
                    </tr>
                    <tr>
                      <td>Orientation</td>
                      <td>September 1, 2024</td>
                    </tr>
                    <tr>
                      <td>Classes Begin</td>
                      <td>September 5, 2024</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === "fees" && (
            <div className="fees-tab">
              <h2>Fee Structure</h2>
              <p>The following fee structure is applicable for the academic year 2024-2025:</p>

              <div className="fee-tables">
                <div className="fee-table-container">
                  <h3>Bachelor of Science in Computer Science</h3>
                  <table className="fee-table">
                    <thead>
                      <tr>
                        <th>Fee Type</th>
                        <th>Amount (PKR)</th>
                        <th>Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Admission Fee</td>
                        <td>10,000</td>
                        <td>One-time</td>
                      </tr>
                      <tr>
                        <td>Tuition Fee</td>
                        <td>25,000</td>
                        <td>Per semester</td>
                      </tr>
                      <tr>
                        <td>Lab Fee</td>
                        <td>5,000</td>
                        <td>Per semester</td>
                      </tr>
                      <tr>
                        <td>Examination Fee</td>
                        <td>3,000</td>
                        <td>Per semester</td>
                      </tr>
                      <tr>
                        <td>Library Fee</td>
                        <td>2,000</td>
                        <td>Per year</td>
                      </tr>
                      <tr>
                        <td>Security Deposit</td>
                        <td>5,000</td>
                        <td>Refundable</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="fee-table-container">
                  <h3>Associate Degree in Information Technology</h3>
                  <table className="fee-table">
                    <thead>
                      <tr>
                        <th>Fee Type</th>
                        <th>Amount (PKR)</th>
                        <th>Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Admission Fee</td>
                        <td>8,000</td>
                        <td>One-time</td>
                      </tr>
                      <tr>
                        <td>Tuition Fee</td>
                        <td>20,000</td>
                        <td>Per semester</td>
                      </tr>
                      <tr>
                        <td>Lab Fee</td>
                        <td>4,000</td>
                        <td>Per semester</td>
                      </tr>
                      <tr>
                        <td>Examination Fee</td>
                        <td>2,500</td>
                        <td>Per semester</td>
                      </tr>
                      <tr>
                        <td>Library Fee</td>
                        <td>1,500</td>
                        <td>Per year</td>
                      </tr>
                      <tr>
                        <td>Security Deposit</td>
                        <td>4,000</td>
                        <td>Refundable</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="fee-table-container">
                  <h3>Diploma in Web Development</h3>
                  <table className="fee-table">
                    <thead>
                      <tr>
                        <th>Fee Type</th>
                        <th>Amount (PKR)</th>
                        <th>Frequency</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Admission Fee</td>
                        <td>5,000</td>
                        <td>One-time</td>
                      </tr>
                      <tr>
                        <td>Tuition Fee</td>
                        <td>15,000</td>
                        <td>Per semester</td>
                      </tr>
                      <tr>
                        <td>Lab Fee</td>
                        <td>3,000</td>
                        <td>Per semester</td>
                      </tr>
                      <tr>
                        <td>Examination Fee</td>
                        <td>2,000</td>
                        <td>Per semester</td>
                      </tr>
                      <tr>
                        <td>Library Fee</td>
                        <td>1,000</td>
                        <td>Per year</td>
                      </tr>
                      <tr>
                        <td>Security Deposit</td>
                        <td>3,000</td>
                        <td>Refundable</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="payment-info">
                <h3>Payment Information</h3>
                <p>Fees can be paid through the following methods:</p>
                <ul>
                  <li>Online bank transfer</li>
                  <li>Bank challan at designated branches</li>
                  <li>Cash payment at the college fee counter</li>
                </ul>
                <p>
                  <strong>Note:</strong> Late fee payment will incur a penalty of PKR 100 per day.
                </p>
              </div>

              <div className="scholarship-info">
                <h3>Scholarships</h3>
                <p>
                  The college offers merit-based and need-based scholarships to deserving students. For more
                  information, please contact the scholarship office or visit the college website.
                </p>
              </div>
            </div>
          )}

          {activeTab === "apply" && (
            <div className="apply-tab">
              <h2>Apply Now</h2>
              <p>Fill out the form below to apply for admission. Fields marked with * are required.</p>

              <form className="application-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number *</label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />
                </div>

                <div className="form-group">
                  <label htmlFor="program">Program of Interest *</label>
                  <select id="program" name="program" value={formData.program} onChange={handleChange} required>
                    <option value="">Select a program</option>
                    <option value="bs-cs">BS in Computer Science</option>
                    <option value="ad-it">Associate Degree in IT</option>
                    <option value="diploma-web">Diploma in Web Development</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="education">Highest Education *</label>
                  <select id="education" name="education" value={formData.education} onChange={handleChange} required>
                    <option value="">Select your education</option>
                    <option value="matric">Matriculation</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="bachelors">Bachelor's Degree</option>
                    <option value="masters">Master's Degree</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="address">Address *</label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Additional Information</label>
                  <textarea id="message" name="message" value={formData.message} onChange={handleChange}></textarea>
                </div>

                <div className="form-submit">
                  <button type="submit" className="submit-button">
                    Submit Application
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Admissions
