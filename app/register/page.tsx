"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  User,
  Check,
  Github,
  Chrome,
  Shield,
  Zap,
  Heart,
  Globe,
  Star,
  TrendingUp,
} from "lucide-react";

const passwordRequirements = [
  { id: "length", label: "8+ characters", check: (p: string) => p.length >= 8 },
  { id: "upper", label: "Uppercase", check: (p: string) => /[A-Z]/.test(p) },
  { id: "lower", label: "Lowercase", check: (p: string) => /[a-z]/.test(p) },
  { id: "number", label: "Number", check: (p: string) => /\d/.test(p) },
];

const features = [
  { icon: BookOpen, text: "50,000+ Books", gradient: "from-blue-500 to-cyan-500" },
  { icon: Globe, text: "150+ Countries", gradient: "from-indigo-500 to-purple-500" },
  { icon: Star, text: "4.9 Star Rating", gradient: "from-amber-500 to-orange-500" },
  { icon: Heart, text: "1.2M+ Readers", gradient: "from-pink-500 to-rose-500" },
];

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  const passwordStrength = passwordRequirements.filter((req) => req.check(password)).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!agreed) {
      setError("Please agree to the terms and conditions");
      return;
    }

    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (name && email && password) {
      router.push("/library");
    } else {
      setError("Please fill in all fields");
      setIsLoading(false);
    }
  };

  // Auto progress step
  useEffect(() => {
    if (name && email) setStep(2);
    if (password && confirmPassword) setStep(3);
  }, [name, email, password, confirmPassword]);

  return (
    <div className="min-h-screen flex overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 3 }}
          className="absolute -bottom-40 -right-40 w-[700px] h-[700px] bg-purple-600/15 rounded-full blur-[180px]"
        />
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 6 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-600/10 rounded-full blur-[120px]"
        />
      </div>

      {/* Left Panel - Registration Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-lg"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 mb-10 group">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="relative"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-xl shadow-indigo-500/30">
                <BookOpen className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -inset-2 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity -z-10" />
            </motion.div>
            <span className="text-3xl font-serif font-bold text-gradient">Libraria</span>
          </Link>

          {/* Progress Steps */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-8"
          >
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                    step >= s
                      ? "bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30"
                      : "bg-slate-800 text-slate-500"
                  }`}
                >
                  {step > s ? <Check className="w-4 h-4" /> : s}
                </div>
                {s < 3 && (
                  <div
                    className={`w-12 h-0.5 transition-all duration-500 ${
                      step > s ? "bg-gradient-to-r from-indigo-500 to-purple-500" : "bg-slate-800"
                    }`}
                  />
                )}
              </div>
            ))}
          </motion.div>

          {/* Header */}
          <div className="mb-8">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl font-serif font-bold text-white mb-3"
            >
              Create your account
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-slate-400 text-lg"
            >
              Join thousands of readers and start your journey
            </motion.p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name & Email Row */}
            <div className="grid grid-cols-2 gap-4">
              {/* Name Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="space-y-2"
              >
                <label htmlFor="name" className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Full Name
                </label>
                <div className="relative">
                  <motion.div
                    animate={{
                      opacity: focusedField === "name" ? 1 : 0,
                      scale: focusedField === "name" ? 1 : 0.95,
                    }}
                    className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-30"
                  />
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="John Doe"
                    className="relative w-full glass-input rounded-xl px-4 py-3.5 text-white placeholder:text-slate-500 focus:outline-none transition-all"
                    required
                  />
                </div>
              </motion.div>

              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="space-y-2"
              >
                <label htmlFor="email" className="text-sm font-medium text-slate-300 flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                <div className="relative">
                  <motion.div
                    animate={{
                      opacity: focusedField === "email" ? 1 : 0,
                      scale: focusedField === "email" ? 1 : 0.95,
                    }}
                    className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-30"
                  />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField(null)}
                    placeholder="you@example.com"
                    className="relative w-full glass-input rounded-xl px-4 py-3.5 text-white placeholder:text-slate-500 focus:outline-none transition-all"
                    required
                  />
                </div>
              </motion.div>
            </div>

            {/* Password Field */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="space-y-2"
            >
              <label htmlFor="password" className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Password
              </label>
              <div className="relative">
                <motion.div
                  animate={{
                    opacity: focusedField === "password" ? 1 : 0,
                    scale: focusedField === "password" ? 1 : 0.95,
                  }}
                  className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur opacity-30"
                />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Create a strong password"
                  className="relative w-full glass-input rounded-xl px-4 py-3.5 pr-12 text-white placeholder:text-slate-500 focus:outline-none transition-all"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              
              {/* Password Strength Indicator */}
              <AnimatePresence>
                {password && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3"
                  >
                    {/* Strength Bar */}
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(passwordStrength / 4) * 100}%` }}
                          className={`h-full rounded-full transition-all duration-300 ${
                            passwordStrength <= 1
                              ? "bg-red-500"
                              : passwordStrength <= 2
                              ? "bg-amber-500"
                              : passwordStrength <= 3
                              ? "bg-yellow-500"
                              : "bg-emerald-500"
                          }`}
                        />
                      </div>
                      <span
                        className={`text-xs font-medium ${
                          passwordStrength <= 1
                            ? "text-red-400"
                            : passwordStrength <= 2
                            ? "text-amber-400"
                            : passwordStrength <= 3
                            ? "text-yellow-400"
                            : "text-emerald-400"
                        }`}
                      >
                        {passwordStrength <= 1 ? "Weak" : passwordStrength <= 2 ? "Fair" : passwordStrength <= 3 ? "Good" : "Strong"}
                      </span>
                    </div>

                    {/* Requirements */}
                    <div className="flex flex-wrap gap-2">
                      {passwordRequirements.map((req) => {
                        const passed = req.check(password);
                        return (
                          <div
                            key={req.id}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs transition-all ${
                              passed
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : "bg-slate-800/50 text-slate-500 border border-slate-700/50"
                            }`}
                          >
                            {passed && <Check className="w-3 h-3" />}
                            {req.label}
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Confirm Password Field */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="space-y-2"
            >
              <label htmlFor="confirmPassword" className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Confirm Password
              </label>
              <div className="relative">
                <motion.div
                  animate={{
                    opacity: focusedField === "confirmPassword" ? 1 : 0,
                    scale: focusedField === "confirmPassword" ? 1 : 0.95,
                  }}
                  className={`absolute -inset-0.5 rounded-xl blur opacity-30 ${
                    confirmPassword && confirmPassword !== password
                      ? "bg-red-500"
                      : "bg-gradient-to-r from-indigo-500 to-purple-500"
                  }`}
                />
                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onFocus={() => setFocusedField("confirmPassword")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Confirm your password"
                  className={`relative w-full glass-input rounded-xl px-4 py-3.5 pr-12 text-white placeholder:text-slate-500 focus:outline-none transition-all ${
                    confirmPassword && confirmPassword !== password
                      ? "border-red-500/50"
                      : ""
                  }`}
                  required
                />
                {confirmPassword && confirmPassword === password && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 text-emerald-400" />
                  </motion.div>
                )}
              </div>
            </motion.div>

            {/* Terms Checkbox */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-start gap-3 pt-2"
            >
              <button
                type="button"
                onClick={() => setAgreed(!agreed)}
                className={`w-5 h-5 rounded-md flex items-center justify-center transition-all flex-shrink-0 mt-0.5 ${
                  agreed
                    ? "bg-gradient-to-br from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30"
                    : "glass-input border border-slate-700"
                }`}
              >
                {agreed && <Check className="w-3.5 h-3.5" />}
              </button>
              <span className="text-sm text-slate-400">
                I agree to the{" "}
                <Link href="/terms" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-indigo-400 hover:text-indigo-300 transition-colors">
                  Privacy Policy
                </Link>
              </span>
            </motion.div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: "auto" }}
                  exit={{ opacity: 0, y: -10, height: 0 }}
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Submit Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <motion.button
                type="submit"
                disabled={isLoading}
                whileHover={{ scale: 1.01, y: -2 }}
                whileTap={{ scale: 0.99 }}
                className="relative w-full group"
              >
                <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-xl blur opacity-60 group-hover:opacity-80 transition-opacity" />
                <div className="relative w-full glass-button rounded-xl py-4 text-white font-semibold flex items-center justify-center gap-3">
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <>
                      Create Account
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </div>
              </motion.button>
            </motion.div>
          </form>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="relative my-8"
          >
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-700/50" />
            </div>
            <div className="relative flex justify-center">
              <span className="px-4 text-sm text-slate-500 bg-background">Or continue with</span>
            </div>
          </motion.div>

          {/* Social Login */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Chrome, name: "Google" },
              { icon: Github, name: "GitHub" },
            ].map((provider) => (
              <motion.button
                key={provider.name}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                className="glass-card rounded-xl py-3.5 flex items-center justify-center gap-3 text-slate-300 hover:text-white transition-colors group"
              >
                <provider.icon className="w-5 h-5" />
                <span className="font-medium">{provider.name}</span>
              </motion.button>
            ))}
          </motion.div>

          {/* Sign In Link */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3 }}
            className="text-center mt-8 text-slate-400"
          >
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
            >
              Sign in
            </Link>
          </motion.p>
        </motion.div>
      </div>

      {/* Right Panel - Decorative */}
      <motion.div
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex lg:w-[45%] relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-bl from-indigo-950/90 via-purple-950/80 to-slate-950/90" />
        
        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center p-12 h-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <span className="text-sm text-slate-300">Join 1.2M+ readers today</span>
            </div>

            <h2 className="text-5xl font-serif font-bold text-white mb-6 leading-tight">
              Start Your{" "}
              <span className="text-gradient-primary">Reading</span>
              <br />Revolution
            </h2>
            <p className="text-lg text-slate-400 max-w-md leading-relaxed mb-10">
              Unlock a world of knowledge and imagination with access to our premium library of curated e-books.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="glass-card rounded-xl p-5 group cursor-default"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-semibold text-white">{feature.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Floating Orbs */}
          <motion.div
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-20 w-32 h-32 rounded-full bg-indigo-500/20 blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, 40, 0],
              x: [0, -30, 0],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-40 left-20 w-40 h-40 rounded-full bg-purple-500/20 blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 4 }}
            className="absolute top-1/2 right-10 w-24 h-24 rounded-full bg-pink-500/15 blur-2xl"
          />

          {/* Particles */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.6, 0] }}
              transition={{
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 4,
              }}
              className="absolute w-1 h-1 bg-indigo-400/60 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
