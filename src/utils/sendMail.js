import nodemailer from 'nodemailer';
import 'dotenv/config';

export const sendMail = async (to: string, subject: string, text: string) => {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Notification Service" <${process.env.SMTP_USER}>`,
    to,
    subject,
    text,
  });
};
