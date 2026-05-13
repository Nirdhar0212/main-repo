const nodemailer = require('nodemailer')
const Contact    = require('../models/Contact')

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

const submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body

    if (!name || !email || !message)
      return res.status(400).json({ message: 'Required fields missing' })

    // 1️⃣ Save to MongoDB (Newbd → contacts collection)
    await Contact.create({ name, email, subject, message })
    console.log(`📥 Contact saved to MongoDB — from: ${name} <${email}>`)

    // 2️⃣ Send email to samdaninirdhar@gmail.com
    const mailOptions = {
      from: `"Shailja Industries Website" <${process.env.GMAIL_USER}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: `📩 New Enquiry: ${subject || 'No Subject'}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e8f5; border-radius: 12px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #001a4d, #0057b8); padding: 24px 30px;">
            <h2 style="color: white; margin: 0; font-size: 1.4rem;">📬 New Contact Form Submission</h2>
            <p style="color: rgba(255,255,255,0.7); margin: 6px 0 0; font-size: 0.9rem;">Shailja Industries Website — Kalol, Gandhinagar, Gujarat</p>
          </div>
          <div style="padding: 28px 30px; background: #f8fbff;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; font-weight: bold; color: #0057b8; width: 120px;">👤 Name</td>
                <td style="padding: 10px 0; color: #333;">${name}</td>
              </tr>
              <tr style="border-top: 1px solid #e0e8f5;">
                <td style="padding: 10px 0; font-weight: bold; color: #0057b8;">📧 Email</td>
                <td style="padding: 10px 0; color: #333;"><a href="mailto:${email}" style="color: #0057b8;">${email}</a></td>
              </tr>
              <tr style="border-top: 1px solid #e0e8f5;">
                <td style="padding: 10px 0; font-weight: bold; color: #0057b8;">📌 Subject</td>
                <td style="padding: 10px 0; color: #333;">${subject || '—'}</td>
              </tr>
              <tr style="border-top: 1px solid #e0e8f5;">
                <td style="padding: 10px 0; font-weight: bold; color: #0057b8; vertical-align: top;">💬 Message</td>
                <td style="padding: 10px 0; color: #333; line-height: 1.6;">${message.replace(/\n/g, '<br/>')}</td>
              </tr>
            </table>
          </div>
          <div style="background: #001a4d; padding: 14px 30px; text-align: center;">
            <p style="color: rgba(255,255,255,0.5); font-size: 0.8rem; margin: 0;">
              Sent from Shailja Industries contact form • Reply directly to ${email}
            </p>
          </div>
        </div>
      `,
      replyTo: email,
    }

    await transporter.sendMail(mailOptions)
    console.log(`📧 Email sent to ${process.env.RECEIVER_EMAIL}`)

    res.json({ success: true, message: 'Message sent successfully' })
  } catch (err) {
    console.error('Contact error:', err.message)
    res.status(500).json({ message: 'Failed to process your message. Try again later.' })
  }
}

module.exports = { submitContact }
