import { Resend } from 'resend';
import dotenv from 'dotenv';

dotenv.config();

const RESEND_API_KEY = process.env.RESEND_API_KEY || "";


const resend = new Resend(RESEND_API_KEY);

interface EmailData {
  to: string;
  subject: string;
  text: string;
}

export const sendEmail = async ({ to, subject, text }: EmailData) => {
  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to,
        subject,
        text
    });
    console.log('Email sent successfully!');
  } catch (error) {
    console.error('Error sending email:', error);
  }
};