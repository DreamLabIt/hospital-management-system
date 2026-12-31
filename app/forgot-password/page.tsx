"use client";

import { useState } from "react";
import { FiMail, FiArrowRight, FiArrowLeft } from "react-icons/fi";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      console.log("Password reset request for:", email);
      setIsLoading(false);
      setIsSubmitted(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f6b45] via-[#0d8a5f] to-[#0f6b45] flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-md relative z-10 animate-scale-in">
        {/* Logo & Header */}
        <div className="text-center mb-8 animate-slide-down">
          <Link href="/" className="inline-block">
            <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg hover-scale">
              <span className="text-2xl font-bold text-[#0f6b45]">DL</span>
            </div>
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Forgot Password?</h1>
          <p className="text-green-100 text-sm md:text-base">
            {isSubmitted 
              ? "Check your email for reset instructions" 
              : "Enter your email to reset your password"}
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-8 animate-slide-up">
          {!isSubmitted ? (
            <>
              {/* Instructions */}
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg animate-slide-up delay-100">
                <p className="text-sm text-gray-700">
                  Enter the email address associated with your account and we'll send you a link to reset your password.
                </p>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Email Field */}
                <div className="animate-slide-up delay-200">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FiMail className="text-gray-400" />
                    </div>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-[#0d8a5f] focus:ring-2 focus:ring-[#0d8a5f]/20 outline-none transition-all duration-300 text-gray-800"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-[#0f6b45] to-[#0d8a5f] text-white py-3 rounded-lg font-semibold text-base flex items-center justify-center gap-2 hover:from-[#0d8a5f] hover:to-[#0f6b45] transition-all duration-300 shadow-lg hover:shadow-xl hover-lift disabled:opacity-50 disabled:cursor-not-allowed animate-slide-up delay-300"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Reset Link</span>
                      <FiArrowRight />
                    </>
                  )}
                </button>
              </form>

              {/* Back to Login */}
              <div className="mt-6 text-center animate-slide-up delay-400">
                <Link
                  href="/login"
                  className="text-sm font-semibold text-[#0d8a5f] hover:text-[#0f6b45] transition-colors duration-200 inline-flex items-center gap-2 hover-scale"
                >
                  <FiArrowLeft />
                  Back to Login
                </Link>
              </div>
            </>
          ) : (
            <>
              {/* Success Message */}
              <div className="text-center space-y-4 animate-scale-in">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <svg
                    className="w-8 h-8 text-[#0f6b45]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Email Sent!</h3>
                <p className="text-gray-600 text-sm">
                  We've sent a password reset link to <strong>{email}</strong>
                </p>
                <p className="text-gray-500 text-xs">
                  Didn't receive the email? Check your spam folder or try again.
                </p>

                {/* Actions */}
                <div className="space-y-3 mt-6">
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="w-full py-3 border-2 border-[#0d8a5f] text-[#0d8a5f] rounded-lg font-semibold hover:bg-[#0d8a5f] hover:text-white transition-all duration-300 hover-scale"
                  >
                    Try Another Email
                  </button>
                  <Link
                    href="/login"
                    className="w-full block py-3 bg-gradient-to-r from-[#0f6b45] to-[#0d8a5f] text-white rounded-lg font-semibold text-center hover:from-[#0d8a5f] hover:to-[#0f6b45] transition-all duration-300 hover-lift"
                  >
                    Back to Login
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Back to Home Link */}
        <div className="text-center mt-6 animate-fade-in">
          <Link
            href="/"
            className="text-white hover:text-green-100 text-sm font-semibold transition-colors duration-200 inline-flex items-center gap-2 hover-scale"
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
