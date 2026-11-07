import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import prisma from "../lib/prisma";
import { emailOTP } from "better-auth/plugins/email-otp";
import { sendEmail } from "./sendEmail";
import { admin } from "better-auth/plugins"

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },
  plugins: [
        admin(),
        emailOTP({ 
            async sendVerificationOTP({ email, otp, type }) { 
              const subject: Record<string, string> = {
                "email_verification": "Your Email Verification OTP ",
                "password_reset": "Your Password Reset OTP",
              }

              void sendEmail({
                to: email,
                subject: subject[type] || "Your Email Verification OTP",
                text: `Your OTP is ${otp}`,
              });
            }, 

            resendStrategy: "rotate", // Rotate OTP on each resend request
            expiresIn: 60, // OTP expires in 60 seconds
        }) 

  ],
  socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID as string, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
            prompt: "select_account"
        }, 
  },

  trustedOrigins: ["http://localhost:5173"], 
});