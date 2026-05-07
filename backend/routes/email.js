const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs-extra');

const router = express.Router();

router.post('/', async (req, res) => {
  const { email, results, template } = req.body;

  if (!email || !results) {
    return res.status(400).json({ error: 'Email and results are required' });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return res.status(200).json({
      success: false,
      message: 'Email not configured — add EMAIL_USER and EMAIL_PASS to .env'
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      },
      tls: { rejectUnauthorized: false }
    });

    await transporter.verify();
    console.log('Email server connected');

    const successResults = results.filter(r => r.success);
    const failCount = results.length - successResults.length;

    // Build attachments from output files
    const attachments = [];
    for (const r of successResults) {
      const filePath = path.join(__dirname, '../../temp/outputs', r.outputFilename);
      if (fs.existsSync(filePath)) {
        attachments.push({
          filename: `formatted_${r.originalName}`,
          path: filePath,
          contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        });
      }
    }

    const fileList = successResults.map(r => `
      <tr>
        <td style="padding:10px 12px;border-bottom:1px solid #1e293b;color:#e2e8f0">${r.originalName}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #1e293b;color:#4ade80;text-align:center">✓ Attached</td>
        <td style="padding:10px 12px;border-bottom:1px solid #1e293b;color:#94a3b8;text-align:center">${r.stats?.changes || 0} changes</td>
      </tr>
    `).join('');

    const html = `
      <!DOCTYPE html>
      <html>
      <body style="margin:0;padding:0;background:#0f172a;font-family:Arial,sans-serif">
        <div style="max-width:600px;margin:40px auto;background:#1e293b;border-radius:16px;overflow:hidden;border:1px solid #334155">

          <div style="background:#4f46e5;padding:32px;text-align:center">
            <h1 style="color:white;margin:0;font-size:28px;font-weight:900">📄 ManuscriptAI</h1>
            <p style="color:#c7d2fe;margin:8px 0 0 0">Your formatted manuscripts are attached!</p>
          </div>

          <div style="padding:32px">
            <div style="display:flex;gap:16px;margin-bottom:24px">
              <div style="flex:1;background:#0f172a;border-radius:12px;padding:16px;text-align:center;border:1px solid #334155">
                <div style="font-size:32px;font-weight:900;color:#4f46e5">${results.length}</div>
                <div style="color:#94a3b8;font-size:12px;margin-top:4px">Total Files</div>
              </div>
              <div style="flex:1;background:#0f172a;border-radius:12px;padding:16px;text-align:center;border:1px solid #334155">
                <div style="font-size:32px;font-weight:900;color:#4ade80">${successResults.length}</div>
                <div style="color:#94a3b8;font-size:12px;margin-top:4px">Attached</div>
              </div>
              <div style="flex:1;background:#0f172a;border-radius:12px;padding:16px;text-align:center;border:1px solid #334155">
                <div style="font-size:32px;font-weight:900;color:#f87171">${failCount}</div>
                <div style="color:#94a3b8;font-size:12px;margin-top:4px">Failed</div>
              </div>
            </div>

            <h3 style="color:#e2e8f0;margin:0 0 12px;font-size:14px;text-transform:uppercase;letter-spacing:1px">
              Attached Files
            </h3>
            <table style="width:100%;border-collapse:collapse;background:#0f172a;border-radius:12px;overflow:hidden;border:1px solid #334155">
              <thead>
                <tr style="background:#1e293b">
                  <th style="padding:10px 12px;text-align:left;color:#64748b;font-size:12px;text-transform:uppercase">File</th>
                  <th style="padding:10px 12px;text-align:center;color:#64748b;font-size:12px;text-transform:uppercase">Status</th>
                  <th style="padding:10px 12px;text-align:center;color:#64748b;font-size:12px;text-transform:uppercase">Changes</th>
                </tr>
              </thead>
              <tbody>${fileList}</tbody>
            </table>

            <div style="margin-top:24px;padding:16px;background:#1e1b4b;border-radius:12px;border:1px solid #3730a3">
              <p style="color:#a5b4fc;margin:0;font-size:13px">
                🎓 Template: <strong style="color:white">${template?.toUpperCase()}</strong><br/>
                ⏱️ Formatted by ManuscriptAI · Hackathon 2024<br/>
                📎 ${attachments.length} file(s) attached to this email
              </p>
            </div>
          </div>

          <div style="padding:20px 32px;border-top:1px solid #334155;text-align:center">
            <p style="color:#475569;font-size:12px;margin:0">
              ManuscriptAI · Domain 4: AI-Driven IT Solutions · Powered by Groq AI
            </p>
          </div>
        </div>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: `"ManuscriptAI" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `📄 Your ${successResults.length} formatted manuscript(s) are ready!`,
      html,
      attachments
    });

    console.log(`Email sent to ${email} with ${attachments.length} attachments`);
    res.json({ success: true, message: `Email sent to ${email} with ${attachments.length} file(s) attached` });

  } catch (err) {
    console.error('Email error:', err.message);
    res.status(500).json({ error: 'Failed to send email: ' + err.message });
  }
});

module.exports = router;