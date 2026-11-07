import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";

import { cn } from "@/lib/utils";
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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../ui/input-group";
import { Eye, EyeOff } from "lucide-react";
import { emailOtp } from "@/lib/auth-client";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const formSchema = z.object({
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(20, "Password must be at most 20 characters.")
    .regex(/[0-9]/, "Password must contain at least one number.")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter.")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter."),
  cpassword: z
    .string()
    .min(8, "Confirm password must be at least 8 characters.")
    .max(20, "Confirm password must be at most 20 characters.")
    .regex(/[0-9]/, "Confirm password must contain at least one number.")
    .regex(
      /[A-Z]/,
      "Confirm password must contain at least one uppercase letter.",
    )
    .regex(
      /[a-z]/,
      "Confirm password must contain at least one lowercase letter.",
    ),
});

export function ForgetPasswordReset({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const [showPassword, setShowPassword] = React.useState(false);
  const [isError, setIsError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [seconds, setSeconds] = React.useState(60);

  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state.email;
  const otp = location.state.otp;

  useEffect(() => {
    if (!email || !otp) {
      navigate("/forget-password");
    }
  }, [email, otp, navigate]);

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

    if(seconds <= 0) {
      navigate("/forget-password");
    }



  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      cpassword: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setIsError(null);

    try {
      const { error } = await emailOtp.resetPassword({
        email, // required
        otp, // required
        password: data.password, // required
      });

      if (error) {
        setIsError(
          error.message || "Failed to reset password. Please try again.",
        );
        return;
      }

      // Password reset successful, navigate to login page
      navigate("/login");


    } catch (error: unknown) {
      setIsError(
        "Failed to reset password. Please try again." +
          (error instanceof Error ? error.message : ""),
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle>Change Password</CardTitle>
          <CardDescription>Enter your new password below</CardDescription>
        </CardHeader>
        <CardContent>
          <form
            id="change-password-form"
            className={cn("flex flex-col gap-6", className)}
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FieldGroup>
              <Field>
                <Controller
                  name="password"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-rhf-demo-password">
                        Password
                      </FieldLabel>

                      <InputGroup>
                        <InputGroupInput
                          {...field}
                          id="form-rhf-demo-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          aria-invalid={fieldState.invalid}
                          className="focus:ring-0 focus:bg-transparent focus:outline-none"
                        />
                        <InputGroupAddon
                          align="inline-end"
                          className="cursor-pointer"
                          onClick={() => setShowPassword((prev) => !prev)}
                        >
                          {showPassword ? (
                            <Eye className="h-4 w-4" />
                          ) : (
                            <EyeOff className="h-4 w-4" />
                          )}
                        </InputGroupAddon>
                      </InputGroup>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </Field>
              <Field>
                <Controller
                  name="cpassword"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-rhf-demo-cpassword">
                        Confirm Password
                      </FieldLabel>
                      <InputGroup>
                        <InputGroupInput
                          {...field}
                          id="form-rhf-demo-cpassword"
                          type={showPassword ? "text" : "password"}
                          placeholder="Confirm your password"
                          aria-invalid={fieldState.invalid}
                          className="focus:ring-0 focus:bg-transparent focus:outline-none"
                        />
                        <InputGroupAddon
                          align="inline-end"
                          className="cursor-pointer"
                          onClick={() => setShowPassword((prev) => !prev)}
                        >
                          {showPassword ? (
                            <Eye className="h-4 w-4" />
                          ) : (
                            <EyeOff className="h-4 w-4" />
                          )}
                        </InputGroupAddon>
                      </InputGroup>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              </Field>
              <Field>
                <Button type="submit" form="change-password-form" disabled={isLoading}>
                  {isLoading ? "Changing..." : "Change Password"}
                </Button>
                {isError && <FieldError errors={[{ message: isError }]} />}
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
