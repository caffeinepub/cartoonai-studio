import { ArrowLeft, Loader2, Sparkles } from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import GradientButton from "../components/GradientButton";
import { useApp } from "../context/AppContext";

export default function AuthPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await login();
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden"
      style={{ background: "#0D0D0F" }}
    >
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-15 blur-[120px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, #7C3AED 0%, #06B6D4 100%)",
        }}
      />

      <button
        type="button"
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft size={16} /> Back to home
      </button>

      <div
        className="glass-card rounded-3xl p-8 md:p-10 w-full max-w-md text-center animate-fade-in-up"
        style={{ background: "rgba(20, 21, 27, 0.92)" }}
      >
        <div className="flex flex-col items-center mb-8">
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
            style={{
              background: "linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)",
            }}
          >
            <Sparkles size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold gradient-text">CartoonAI Studio</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Professional AI Cartoonization
          </p>
        </div>

        <h2 className="text-xl font-semibold mb-2">Welcome back</h2>
        <p className="text-sm text-muted-foreground mb-8">
          Sign in to start creating amazing cartoon videos
        </p>

        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl font-medium text-sm transition-all duration-150 hover:shadow-md disabled:opacity-60"
          style={{
            background: "#fff",
            color: "#1a1a1a",
            border: "1px solid #e2e8f0",
          }}
        >
          {loading ? (
            <Loader2 size={18} className="animate-spin text-gray-500" />
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <title>Google</title>
              <path
                d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"
                fill="#4285F4"
              />
              <path
                d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18z"
                fill="#34A853"
              />
              <path
                d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332z"
                fill="#FBBC05"
              />
              <path
                d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"
                fill="#EA4335"
              />
            </svg>
          )}
          {loading ? "Signing you in\u2026" : "Continue with Google"}
        </button>

        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 border-t border-white/10" />
          <span className="text-xs text-muted-foreground">or</span>
          <div className="flex-1 border-t border-white/10" />
        </div>

        <GradientButton
          variant="outline"
          className="w-full"
          onClick={handleGoogleSignIn}
          disabled={loading}
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : null}
          Continue as Guest
        </GradientButton>

        <p className="text-xs text-muted-foreground mt-6">
          By signing in, you agree to our{" "}
          <span className="underline cursor-pointer hover:text-foreground">
            Terms of Service
          </span>{" "}
          and{" "}
          <span className="underline cursor-pointer hover:text-foreground">
            Privacy Policy
          </span>
          .
        </p>
      </div>
    </div>
  );
}
