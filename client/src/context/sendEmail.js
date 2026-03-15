import nodemailer from 'nodemailer';
import { predefinedUsers } from '../assets/assets.js';
import dotenv from 'dotenv';
dotenv.config();

export const sendAccessRequestEmail = async ({ name, email, reason }) => {
  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,   // Your moderator email
        pass: process.env.EMAIL_PASS,   // App password from Google
      },
    });

    const mailOptions = {
      from: `"Access Request Bot" <${process.env.EMAIL_USER}>`,
      to: predefinedUsers.moderators.join(','), // send to ALL moderators
      subject: 'New Teacher Access Request',
      text: `👋 A new access request has been submitted:\n\nFull Name: ${name}\nEmail: ${email}\nReason: ${reason}`,
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Email sent successfully to moderators!');
  } catch (error) {
    console.error('❌ Error sending email:', error);
  }
};
