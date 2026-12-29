import nodemailer from "nodemailer";

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[char];
  });
}

const transporter = nodemailer.createTransport({
  host: requiredEnv("SMTP_HOST"),
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === "true", // true for port 465; false for 587
  auth: {
    user: requiredEnv("SMTP_USER"),
    pass: requiredEnv("SMTP_PASS"),
  },
});

/** Sends a Better Auth password-reset link to the user. */
export async function sendPasswordResetEmail(
  email: string,
  resetUrl: string,
): Promise<void> {
  const from = process.env.SMTP_FROM || requiredEnv("SMTP_USER");
  const safeUrl = escapeHtml(resetUrl);

  await transporter.sendMail({
    from,
    to: email,
    subject: "Reset your password",
    text: `We received a request to reset your password. Open this link to choose a new password: ${resetUrl}\n\nIf you did not request this, you can ignore this email.`,
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937;max-width:560px;margin:0 auto;padding:24px">
        <h2 style="color:#334155">Reset your password</h2>
        <p>We received a request to reset your password. Use the button below to choose a new one.</p>
        <p style="margin:28px 0">
          <a href="${safeUrl}" style="display:inline-block;background:#334155;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:8px">Reset password</a>
        </p>
        <p>If the button does not work, copy and paste this link into your browser:</p>
        <p style="word-break:break-all"><a href="${safeUrl}">${safeUrl}</a></p>
        <p>If you did not request a password reset, you can ignore this email.</p>
      </div>
    `,
  });
}
