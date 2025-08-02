import { OnlineCourseRequest } from "../models/OnlineCourseRequest.js"
import { Course } from "../models/Course.js"
import nodemailer from "nodemailer"

// Configure nodemailer transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
 auth: {
    user: process.env.EMAIL_USER || "aneesliaqat557@gmail.com",
    pass: process.env.EMAIL_PASS || "yqya skmo gkil epfd",
  },
})

// Create a new online course request
export const createOnlineCourseRequest = async (req, res) => {
  try {
    const { studentName, studentEmail, phoneNumber, courseId, platform, preferredTime, message } = req.body

    // Get course details
    const course = await Course.findById(courseId)
    if (!course) {
      return res.status(404).json({ message: "Course not found" })
    }

    // Create the request
    const onlineCourseRequest = new OnlineCourseRequest({
      studentName,
      studentEmail,
      phoneNumber,
      courseId,
      courseTitle: course.title,
      platform,
      preferredTime,
      message,
    })

    await onlineCourseRequest.save()

    // Try to send email to student
    try {
      const mailOptions = {
        from: process.env.EMAIL_USER || "aneesliaqat557@gmail.com",
        to: studentEmail,
        subject: "Online Course Request Received",
        html: `
          <h2>Online Course Request Confirmation</h2>
          <p>Dear ${studentName},</p>
          <p>We have received your request for online classes for the course: <strong>${course.title}</strong></p>
          <p><strong>Platform:</strong> ${platform.charAt(0).toUpperCase() + platform.slice(1)}</p>
          <p><strong>Preferred Time:</strong> ${preferredTime}</p>
          <p>Our team will review your request and get back to you within 24-48 hours.</p>
          <p>Thank you for choosing our platform!</p>
          <br>
          <p>Best regards,</p>
          <p>College Website Team</p>
        `,
      }

      await transporter.sendMail(mailOptions)
      
      res.status(201).json({
        message: "Online course request submitted successfully. You will receive a confirmation email shortly.",
        request: onlineCourseRequest,
      })
    } catch (emailError) {
      console.error("Email sending failed:", emailError.message)
      // Still return success since the request was saved, just email failed
      res.status(201).json({
        message: "Online course request submitted successfully. Email notification could not be sent, but your request has been recorded.",
        request: onlineCourseRequest,
        emailError: "Email notification failed - please check your email configuration",
      })
    }
  } catch (error) {
    console.error("Error creating online course request:", error)
    res.status(500).json({ message: "Failed to submit request", error: error.message })
  }
}

// Get all online course requests (for admin)
export const getAllOnlineCourseRequests = async (req, res) => {
  try {
    const requests = await OnlineCourseRequest.find()
      .populate("courseId", "title instructor")
      .sort({ createdAt: -1 })

    res.json(requests)
  } catch (error) {
    console.error("Error fetching online course requests:", error)
    res.status(500).json({ message: "Failed to fetch requests", error: error.message })
  }
}

// Update request status
export const updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params
    const { status } = req.body

    const request = await OnlineCourseRequest.findByIdAndUpdate(id, { status }, { new: true })

    if (!request) {
      return res.status(404).json({ message: "Request not found" })
    }

    // Send status update email
    let emailSubject = ""
    let emailContent = ""

    if (status === "approved") {
      emailSubject = "Online Course Request Approved"
      emailContent = `
        <h2>Great News!</h2>
        <p>Dear ${request.studentName},</p>
        <p>Your request for online classes for <strong>${request.courseTitle}</strong> has been approved!</p>
        <p>We will contact you soon with the meeting details for ${request.platform}.</p>
        <p>Thank you for your patience!</p>
      `
    } else if (status === "rejected") {
      emailSubject = "Online Course Request Update"
      emailContent = `
        <h2>Course Request Update</h2>
        <p>Dear ${request.studentName},</p>
        <p>We regret to inform you that your request for online classes for <strong>${request.courseTitle}</strong> could not be approved at this time.</p>
        <p>Please feel free to contact us for alternative options.</p>
      `
    }

    if (emailSubject && emailContent) {
      try {
        const mailOptions = {
          from: process.env.EMAIL_USER || "aneesliaqat557@gmail.com",
          to: request.studentEmail,
          subject: emailSubject,
          html: emailContent + `
            <br>
            <p>Best regards,</p>
            <p>College Website Team</p>
          `,
        }

        await transporter.sendMail(mailOptions)
      } catch (emailError) {
        console.error("Status email sending failed:", emailError.message)
        // Continue without failing the request update
      }
    }

    res.json({ message: "Request status updated successfully", request })
  } catch (error) {
    console.error("Error updating request status:", error)
    res.status(500).json({ message: "Failed to update request", error: error.message })
  }
}

// Delete a request
export const deleteOnlineCourseRequest = async (req, res) => {
  try {
    const { id } = req.params

    const request = await OnlineCourseRequest.findByIdAndDelete(id)

    if (!request) {
      return res.status(404).json({ message: "Request not found" })
    }

    res.json({ message: "Request deleted successfully" })
  } catch (error) {
    console.error("Error deleting request:", error)
    res.status(500).json({ message: "Failed to delete request", error: error.message })
  }
}
