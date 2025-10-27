import nodemailer from "nodemailer";
import type { InsertContactInquiry } from "@shared/schema";

const createTransporter = () => {
  const host = process.env.SMTP_HOST || "smtp.ethereal.email";
  const port = parseInt(process.env.SMTP_PORT || "587");
  const user = process.env.SMTP_USER || "";
  const pass = process.env.SMTP_PASS || "";

  if (!user || !pass) {
    console.warn(
      "⚠️  SMTP credentials not configured. Emails will not be sent in production."
    );
    console.warn(
      "Set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS environment variables."
    );
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
  });
};

export async function sendContactNotification(
  inquiry: InsertContactInquiry
): Promise<boolean> {
  const transporter = createTransporter();

  if (!transporter) {
    console.error(
      "❌ SMTP not configured - cannot send email notification:",
      {
        to: process.env.CONTACT_EMAIL || "hello@greencity.nyc",
        from: inquiry.email,
        name: inquiry.name,
        service: inquiry.serviceInterest,
      }
    );
    return false;
  }

  try {
    const recipientEmail = process.env.CONTACT_EMAIL || "hello@greencity.nyc";

    const info = await transporter.sendMail({
      from: `"GreenCity Contact Form" <${process.env.SMTP_USER}>`,
      to: recipientEmail,
      replyTo: inquiry.email,
      subject: `New Contact Inquiry: ${inquiry.serviceInterest}`,
      text: `
New contact inquiry received from GreenCity website:

Name: ${inquiry.name}
Email: ${inquiry.email}
Phone: ${inquiry.phone || "Not provided"}
Service Interest: ${inquiry.serviceInterest}

Message:
${inquiry.message}

---
This inquiry was submitted via the GreenCity website contact form.
      `.trim(),
      html: `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: 'Inter', Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: #2d5f3e; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
    .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 8px 8px; }
    .field { margin-bottom: 15px; }
    .label { font-weight: 600; color: #2d5f3e; }
    .value { margin-top: 5px; }
    .message { background: white; padding: 15px; border-left: 4px solid #2d5f3e; margin-top: 20px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h2 style="margin: 0;">New Contact Inquiry</h2>
    </div>
    <div class="content">
      <div class="field">
        <div class="label">Name:</div>
        <div class="value">${inquiry.name}</div>
      </div>
      <div class="field">
        <div class="label">Email:</div>
        <div class="value"><a href="mailto:${inquiry.email}">${inquiry.email}</a></div>
      </div>
      ${
        inquiry.phone
          ? `
      <div class="field">
        <div class="label">Phone:</div>
        <div class="value"><a href="tel:${inquiry.phone}">${inquiry.phone}</a></div>
      </div>`
          : ""
      }
      <div class="field">
        <div class="label">Service Interest:</div>
        <div class="value">${inquiry.serviceInterest}</div>
      </div>
      <div class="message">
        <div class="label">Message:</div>
        <div class="value">${inquiry.message.replace(/\n/g, "<br>")}</div>
      </div>
    </div>
  </div>
</body>
</html>
      `.trim(),
    });

    console.log("✅ Email sent successfully:", info.messageId);
    return true;
  } catch (error) {
    console.error("❌ Error sending email:", error);
    return false;
  }
}
