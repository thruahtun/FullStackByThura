import { createAuthClient } from "better-auth/react"
import { adminClient, emailOTPClient } from "better-auth/client/plugins"

export const { signIn, signUp, signOut, useSession, emailOtp }  = createAuthClient({
    /** The base URL of the server (optional if you're using the same domain) */
    baseURL: "http://localhost:8080",
    plugins: [
        adminClient(),emailOTPClient() 
    ],
    fetchOptions: {
      credentials: "include",
    },
    
})


