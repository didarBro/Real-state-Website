"use client";

import { useState, FormEvent, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, isLoading } = useAuth();

  // Redirect if already authenticated
  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      router.push("/dashboard");
    }
  }, [isAuthenticated, isLoading, router]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const success = await login(email, password);
      if (success) {
        router.push("/dashboard");
      } else {
        setError("Invalid email or password. Please try again.");
      }
    } catch (err: any) {
      const errorMessage = err?.response?.data?.message || err?.message || "An error occurred. Please try again.";
      setError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show loading state while checking authentication
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#1A1A1A]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#3DB246] mx-auto mb-4"></div>
          <p className="text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  // Don't render if authenticated (will redirect)
  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="h-screen flex overflow-hidden">
      {/* Left Panel - Image/Design */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#191919] overflow-hidden">
        {/* Background Image - You can add a building image here */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#191919] via-[#1A1A1A] to-[#262626] opacity-90"></div>
        
        {/* Decorative Elements */}
        <div className="relative z-10 flex flex-col justify-center items-center w-full h-full p-12">
          <div className="max-w-lg">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              #1 Interior Company
            </h2>
            <h3 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Design your dream
            </h3>
            <h3 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              work with us
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Libero sit sit egestas
              lacinia pharetra potenti at elit. Lacus pulvinar diam enim ipsum
              consequat mauris.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="w-full lg:w-1/2 bg-[#1A1A1A] flex items-center justify-center p-6 md:p-8 lg:p-12 overflow-hidden">
        <div className="w-full max-w-md max-h-full overflow-y-auto scrollbar-hide">
          {/* Logo */}
          <Link href="/" className="flex items-center justify-center gap-2 mb-8">
            <div className="flex items-center gap-2">
              <span className="text-[#3DB246] text-2xl font-bold">eco</span>
              <span className="text-white text-2xl font-bold">Wave</span>
            </div>
          </Link>
          <p className="text-[#3DB246] text-sm text-center mb-8">
            Green Living Source For Life
          </p>

          {/* Heading */}
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 text-center">
            Welcome Back
          </h1>
          <p className="text-gray-400 mb-8 text-center">
            Sign in to your admin account
          </p>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Email Address
              </label>
              <Input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#262626] border-[#333333] text-white placeholder:text-gray-500 focus:border-[#3DB246] focus:ring-[#3DB246]"
                placeholder="Enter your email"
                required
                disabled={isSubmitting}
              />
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-300 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#262626] border-[#333333] text-white placeholder:text-gray-500 focus:border-[#3DB246] focus:ring-[#3DB246] pr-10"
                  placeholder="Enter your password"
                  required
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
                  disabled={isSubmitting}
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-[#3DB246] bg-[#262626] border-[#333333] rounded focus:ring-[#3DB246] focus:ring-2"
                  disabled={isSubmitting}
                />
                <span className="ml-2 text-sm text-gray-300">Remember me</span>
              </label>
              <Link
                href="/forgot-password"
                className="text-sm text-[#3DB246] hover:text-[#4CAF50] transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-[#3DB246] hover:bg-[#20b955] text-white py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing in..." : "Sign In"}
            </Button>
          </form>

        </div>
      </div>
    </div>
  );
}

