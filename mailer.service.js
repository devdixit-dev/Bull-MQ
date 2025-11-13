import nodemailer from 'nodemailer';

const transport = nodemailer.createTransport({
  host: process.env.HOST_URI,
  port: process.env.SMTP_PORT,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

const SendMail = async (to, subject, text) => {
  await transport.sendMail({
    sender: process.env.ADMIN_EMAIL,
    to, subject, text
  });
}

export default SendMail