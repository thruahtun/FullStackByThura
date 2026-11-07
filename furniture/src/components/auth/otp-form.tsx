import React, { useEffect, useState } from "react";
import {  useLocation, useNavigate } from "react-router";
import { REGEXP_ONLY_DIGITS } from "input-otp";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { emailOtp } from "@/lib/auth-client";



export function OTPForm({ ...props }: React.ComponentProps<typeof Card>) {


  const [error, setError] = useState<string | null>(null);
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [seconds, setSeconds] = useState(60);


  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state.email;

  useEffect( () => {
    if(!email) {
      navigate("signup");
    }
  }, [email,navigate] )


 

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);


 const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setIsLoading(true);
    setError(null);
    setIsPending(true);

    if(otp.length !== 6) {
      setError("Please enter a valid 6-digit code.");
      return;
    }

    try{
      const {error} = await emailOtp.verifyEmail({
        email, // required
        otp, // required
      });

      if(error) {
        setError(error.message || "Failed to verify OTP. Please try again.");
        return;
      }

      navigate("/login");
    }catch(error: unknown) {
      setError("Failed to verify OTP. Please try again." + (error instanceof Error ? error.message : ""));
    } finally {
      setIsLoading(false);
      setIsPending(false);
    }


    // console.log("OTP submitted:", otp);
  }

  const handleResend = async () => {
      setError(null);
    


    const { error } = await emailOtp.sendVerificationOtp({
      email,
      type: "email-verification",
    });

      if (!error) {
        setSeconds(60);
        setOtp("");
      }

    if (error) {
      setError("Failed to resend OTP. Please try again." + (error instanceof Error ? error.message : ""));
    }
  };

    return (
      <Card {...props}>
        <CardHeader className="text-center">
          <CardTitle className="text-xl">Enter verification code</CardTitle>
          <CardDescription>
            We sent a 6-digit code to your phone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form id="otp-form" onSubmit={onSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="otp" className="sr-only">
                  Verification code
                </FieldLabel>
                <InputOTP
                  maxLength={6}
                  id="otp"
                  pattern={REGEXP_ONLY_DIGITS}
                  name="otp"
                  value={otp}
                  onChange={(value) => {
                    setOtp(value);
                    setError("");
                  }}
                >
                  <InputOTPGroup className="gap-2.5 *:data-[slot=input-otp-slot]:rounded-md *:data-[slot=input-otp-slot]:border">
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
                <FieldDescription className="text-center">
                  Enter the 6-digit code sent to your phone.
                </FieldDescription>
                <p className="text-red-500">Code expires in {seconds}s</p>
                {error && (
                  <p className="text-destructive mt-2 text-center text-sm">
                    {error}
                  </p>
                )}
              </Field>
              <Button
                type="submit"
                form="otp-form"
                disabled={isLoading || isPending}
              >
                {isLoading || isPending ? "Verifying..." : "Verify"}
              </Button>
              <FieldDescription className="text-center">
                Didn&apos;t receive the code?{" "}
                <Button
                  onClick={handleResend}
                  disabled={seconds > 0}
                >
                  Resend
                </Button>
              </FieldDescription>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    );
  }
