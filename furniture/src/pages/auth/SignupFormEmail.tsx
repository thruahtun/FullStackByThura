import { Bed } from "lucide-react";

import { SignupForm } from "@/components/auth/signup-form";
import { Link } from "react-router";

export default function SignupPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link to="#" className="flex items-center gap-2 self-center font-medium">
          <div className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Bed className="size-4" />
          </div>
          Furniture
        </Link>
        <SignupForm />
      </div>
    </div>
  );
}
