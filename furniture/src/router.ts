import { createBrowserRouter } from "react-router";
import RootLayout from "./components/layout/RootLayout";
import App from "./pages/App";
import ProductsPage from "./pages/products/ProductsPage";
import CartPage from "./pages/cart/CartPage";
import AboutPage from "./pages/about/AboutPage";
import LoginPage from "./pages/auth/LoginForm";
import SignupEmailPage from "./pages/auth/SignupFormEmail";
import OTPPage from "./pages/auth/SignupFormOtp";
import AuthRootLayout from "./components/layout/AuthRootLayout";
import ForgetEmailForm from "./pages/auth/ForgetEmailForm";
import ForgetOtpForm from "./pages/auth/ForgetOtpForm";
import ForgetResetPassword from "./pages/auth/ForgetPasswordForm";
import ForgetEmailLayout from "./components/layout/ForgetEmailLayout";
import ErrorPage from "./pages/ErrorPage";

export const router =   createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: App },
      { path: "products", Component: ProductsPage },
      { path: "cart", Component: CartPage },
      { path: "about", Component: AboutPage },
    ],
  },
  {
    path: "/login",
    Component: LoginPage, 
    ErrorBoundary: ErrorPage,
  },
  {
    path: "/forget-password",
    Component: ForgetEmailLayout ,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: ForgetEmailForm },  
      { path: "otp", Component: ForgetOtpForm },
      { path: "reset-password", Component: ForgetResetPassword },
    ]
  },
  {
    path: "/signup",
    Component: AuthRootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: SignupEmailPage },
      { path: "otp", Component: OTPPage }
    ],

  },
  {
    path: "*",
    Component: ErrorPage,
  }
]);
