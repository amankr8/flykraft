import { Analytics } from "@vercel/analytics/react";
import AuthPage from "./features/auth/AuthPage.jsx";
import LandingPage from "./features/landing/LandingPage.jsx";

export default function App() {
  const path = window.location.pathname;
  if (path === "/signup" || path === "/login") {
    return (
      <>
        <AuthPage mode={path.slice(1)} />
        <Analytics />
      </>
    );
  }
  return (
    <>
      <LandingPage />
      <Analytics />
    </>
  );
}
