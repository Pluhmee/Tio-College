/**
 * TIO College — Contact Form Backend
 * Express + Nodemailer
 *
 * Reads config from environment variables (see .env.example)
 * Start with: node index.js  OR  npm start
 */

const express  = require('express');
const cors     = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();

// ── Middleware ──────────────────────────────────────────────
app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
  methods: ['POST'],
}));

// ── Email transporter ───────────────────────────────────────
const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST   || 'smtp.gmail.com',
  port:   parseInt(process.env.SMTP_PORT || '587', 10),
  secure: process.env.SMTP_SECURE === 'true', // true for 465, false for 587
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// ── Validation helper ───────────────────────────────────────
function validateBody({ name, email, message }) {
  const errors = [];
  if (!name || name.trim().length < 2)
    errors.push('Name must be at least 2 characters.');
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.push('A valid email address is required.');
  if (!message || message.trim().length < 10)
    errors.push('Message must be at least 10 characters.');
  return errors;
}

// ── Contact endpoint ────────────────────────────────────────
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;

  // 1. Validate inputs
  const errors = validateBody({ name, email, message });
  if (errors.length) {
    return res.status(400).json({ success: false, errors });
  }

  // 2. Build email options
  const mailOptions = {
    from:    `"TIO College Website" <${process.env.SMTP_USER || 'oluladefolake01@gmail.com'}>`,
    to:      process.env.SCHOOL_EMAIL || 'oluladefolake01@gmail.com',
    replyTo: email,
    subject: `New Website Enquiry from ${name.trim()}`,
    text: `
You have received a new message via the TIO College website contact form.

Name:    ${name.trim()}
Email:   ${email.trim()}
Message:
${message.trim()}

---
This email was sent from the TIO College website contact form.
    `.trim(),
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;border:1px solid #dde3f0;border-radius:10px;overflow:hidden;">
        <div style="background:#1a3a6b;padding:24px 32px;">
          <h2 style="color:#ffffff;margin:0;font-size:20px;">New Enquiry — TIO College Website</h2>
        </div>
        <div style="padding:32px;">
          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:8px 0;font-weight:600;color:#3d4a6b;width:100px;">Name</td>
              <td style="padding:8px 0;color:#1c2340;">${escapeHtml(name.trim())}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;font-weight:600;color:#3d4a6b;">Email</td>
              <td style="padding:8px 0;color:#1c2340;">
                <a href="mailto:${escapeHtml(email.trim())}" style="color:#1e5bb8;">${escapeHtml(email.trim())}</a>
              </td>
            </tr>
          </table>
          <hr style="border:none;border-top:1px solid #dde3f0;margin:20px 0;">
          <p style="font-weight:600;color:#3d4a6b;margin-bottom:8px;">Message</p>
          <p style="color:#1c2340;line-height:1.7;white-space:pre-wrap;">${escapeHtml(message.trim())}</p>
        </div>
        <div style="background:#f9f5ee;padding:16px 32px;font-size:12px;color:#7a86a1;">
          Sent via the TIO College website contact form.
        </div>
      </div>
    `,
  };

  // 3. Send mail
  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: 'Your message has been sent successfully.' });
  } catch (err) {
    console.error('[Mailer error]', err.message);
    return res.status(500).json({ success: false, errors: ['Failed to send email. Please try again later.'] });
  }
});

// ── Health check ────────────────────────────────────────────
app.get('/api/health', (_, res) => res.json({ status: 'ok' }));

// ── Start server ────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅  TIO College API running on http://localhost:${PORT}`);
});

// ── Utility ─────────────────────────────────────────────────
function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
