"use client";
import ThemeSwitcher from "@/components/ThemeSwitcher/ThemeSwitcher";
import { useSendTo } from "@/helpers/useSend";
import { Check, Eye, EyeClosed, Mic } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

const GoogleIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="h-4 w-4">
    <path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 1 1 0-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.97 9.97 0 0 0 12.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748z" />
  </svg>
);

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 98 96" fill="currentColor" className="h-4 w-4">
    <path fillRule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a47 47 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0" clipRule="evenodd" />
  </svg>
);

export default function SignUpPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [tandc, setTandc] = useState(false);
  const [loading, setLoading] = useState(false);
  const sendTo = useSendTo();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSignUp = async () => {
    if (!tandc) return;
    setLoading(true);
    try {
      // TODO: Connect to backend registration endpoint
      await new Promise((r) => setTimeout(r, 800));
      sendTo("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full min-h-screen flex overflow-hidden items-center font-inter bg-background">
      {/* Right panel — decorative */}
      <div className="hidden md:flex w-[50%] h-[96vh] bg-surface rounded-3xl ml-4 flex-col justify-center items-center border border-outline/20 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-br from-tertiary/10 via-transparent to-primary/5 pointer-events-none" />
        <div className="relative z-10 px-12 text-center">
          <div className="text-4xl font-poppins font-bold mb-4 leading-snug">
            Your next interview<br />
            <span className="gradient-text">starts here.</span>
          </div>
          <p className="text-sm text-on-background/60 max-w-xs mb-10">
            Create your free account and start practicing with an AI that adapts to your target role.
          </p>
          {/* Feature checklist */}
          <div className="space-y-3 text-left max-w-xs">
            {[
              "3 free mock interviews on signup",
              "Instant AI feedback after every session",
              "Resume-aware question generation",
              "Dashboard to track your progress",
              "30+ job role tracks available",
            ].map((f) => (
              <div key={f} className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-tertiary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check size={11} className="text-tertiary" strokeWidth={3} />
                </div>
                <span className="text-sm text-on-background/80">{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Left panel — form */}
      <div className="w-full md:w-[50%] h-full flex justify-center flex-col items-center px-6 py-10">
        <div className="w-full max-w-[400px]">
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-8 h-8 rounded-lg bg-tertiary flex items-center justify-center">
              <Mic size={16} className="text-white" />
            </div>
            <span className="font-poppins font-bold text-lg">AirInt</span>
          </Link>

          <div className="flex items-center justify-between mb-1">
            <h1 className="text-2xl font-bold">Create your account</h1>
            <ThemeSwitcher />
          </div>
          <p className="text-sm text-on-background/50 mb-8">Start for free — no credit card required</p>

          {/* OAuth */}
          <div className="space-y-3 mb-6">
            <button className="w-full flex justify-center items-center gap-2.5 py-2.5 border border-outline/40 rounded-xl hover:border-tertiary hover:bg-tertiary/5 transition-all duration-200 text-sm font-medium">
              <GoogleIcon />
              Sign up with Google
            </button>
            <button className="w-full flex justify-center items-center gap-2.5 py-2.5 border border-outline/40 rounded-xl hover:border-tertiary hover:bg-tertiary/5 transition-all duration-200 text-sm font-medium">
              <GithubIcon />
              Sign up with GitHub
            </button>
          </div>

          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-outline/30" />
            <span className="text-xs text-on-background/40">or use email</span>
            <div className="flex-1 h-px bg-outline/30" />
          </div>

          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="text-sm font-medium mb-1.5 block">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="Alex Johnson"
                value={form.name}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-outline/40 bg-surface focus:outline-none focus:border-tertiary text-sm transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-medium mb-1.5 block">Email</label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-outline/40 bg-surface focus:outline-none focus:border-tertiary text-sm transition-colors"
              />
            </div>
            <div className="relative">
              <label htmlFor="password" className="text-sm font-medium mb-1.5 block">Password</label>
              <input
                id="password"
                type={showPass ? "text" : "password"}
                placeholder="Create a strong password"
                value={form.password}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-outline/40 bg-surface focus:outline-none focus:border-tertiary text-sm transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                className="absolute right-3 bottom-2.5 text-on-background/40 hover:text-on-background transition-colors"
              >
                {showPass ? <Eye size={16} /> : <EyeClosed size={16} />}
              </button>
            </div>
          </div>

          {/* Password strength */}
          {form.password && (
            <div className="mt-3 flex gap-1.5">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    form.password.length >= i * 3
                      ? i <= 2
                        ? "bg-yellow-400"
                        : "bg-green-500"
                      : "bg-outline/30"
                  }`}
                />
              ))}
              <span className="text-xs text-on-background/40 ml-1">
                {form.password.length < 6 ? "Weak" : form.password.length < 10 ? "Fair" : "Strong"}
              </span>
            </div>
          )}

          <div className="flex items-start gap-2 mt-5">
            <button
              onClick={() => setTandc((p) => !p)}
              className="w-4 h-4 border border-outline/50 rounded flex items-center justify-center hover:border-tertiary transition-colors flex-shrink-0 mt-0.5"
            >
              {tandc && <Check size={12} className="text-tertiary" strokeWidth={3} />}
            </button>
            <span className="text-xs text-on-background/60">
              I agree to AirInt&apos;s{" "}
              <span className="underline cursor-pointer underline-offset-2 hover:text-tertiary">Terms of Service</span>
              {" "}and{" "}
              <span className="underline cursor-pointer underline-offset-2 hover:text-tertiary">Privacy Policy</span>
            </span>
          </div>

          <button
            onClick={handleSignUp}
            disabled={loading || !tandc}
            className="w-full mt-5 py-3 rounded-xl bg-tertiary text-white font-semibold text-sm hover:bg-tertiary/90 transition-colors disabled:opacity-50"
          >
            {loading ? "Creating account…" : "Create Free Account"}
          </button>

          <p className="mt-4 text-center text-xs text-on-background/50">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-tertiary font-medium hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
