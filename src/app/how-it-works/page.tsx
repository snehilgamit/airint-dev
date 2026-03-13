"use client";
import { Header } from "@/components/Header/Header";
import Link from "next/link";
import {
  Mic, Brain, BarChart2, FileText, Shield, Users,
  CheckCircle, ArrowRight, Zap, Target, Clock, Award
} from "lucide-react";

const steps = [
  {
    n: "01",
    icon: <Target size={28} />,
    title: "Choose Your Interview Track",
    desc: "Select from 30+ role-specific tracks including Software Engineering, Product Management, Data Science, UX Design, and more. Pick your target company type, experience level, and session length.",
    detail: ["Frontend, Backend, Full Stack, Data, ML/AI, DevOps, PM, Design, and more", "Junior, Mid-Level, Senior, and Staff-level difficulty", "Sessions from 10 to 45 minutes"],
  },
  {
    n: "02",
    icon: <Mic size={28} />,
    title: "Talk With the AI Interviewer",
    desc: "Start speaking and the AI adapts in real time. It listens to your answers, follows up with probing questions, challenges your reasoning, and simulates the dynamic feel of a real interview.",
    detail: ["Real-time speech-to-text with instant AI response", "Dynamic follow-up questions based on your answers", "Covers technical, behavioral, and case-study question types"],
  },
  {
    n: "03",
    icon: <Brain size={28} />,
    title: "Receive Instant AI Feedback",
    desc: "After each session, get a detailed performance report covering communication quality, technical accuracy, confidence, pacing, and specific areas for improvement — ready in seconds.",
    detail: ["Scores across 5 performance dimensions", "Strength highlights and improvement areas", "Transcript review with annotated moments"],
  },
  {
    n: "04",
    icon: <BarChart2 size={28} />,
    title: "Track Progress Over Time",
    desc: "Your dashboard shows trends across sessions, skill area maps, streak data, and a personalized action plan. See exactly how much you've improved and what to focus on next.",
    detail: ["Score trend charts across all sessions", "Skill heat map by topic area", "AI-generated learning action plan"],
  },
];

const features = [
  { icon: <Zap size={18} />, title: "No Scheduling Required", desc: "Start a session in under 10 seconds, 24/7 — no booking, no waiting." },
  { icon: <FileText size={18} />, title: "Resume-Aware Questions", desc: "Upload your resume and the AI personalizes every question to your experience." },
  { icon: <Shield size={18} />, title: "Private & Secure", desc: "Your sessions are encrypted and never shared. Full control over your data." },
  { icon: <Clock size={18} />, title: "Flexible Lengths", desc: "10, 20, 30, or 45-minute sessions to fit your schedule." },
  { icon: <Users size={18} />, title: "30+ Role Tracks", desc: "Specialized interview paths for every tech and business role type." },
  { icon: <Award size={18} />, title: "Proven Results", desc: "92% of regular users report improved confidence in real interviews." },
];

const roles = [
  { emoji: "⚡", title: "Frontend Engineer", topics: ["React/Vue/Angular", "CSS & Layout", "Performance", "Testing"] },
  { emoji: "🖥️", title: "Backend Engineer", topics: ["APIs & Databases", "Distributed Systems", "Security", "Caching"] },
  { emoji: "📊", title: "Data Scientist", topics: ["ML Fundamentals", "Statistics", "Model Evaluation", "Python"] },
  { emoji: "🎯", title: "Product Manager", topics: ["Product Sense", "Metrics", "Prioritization", "Execution"] },
  { emoji: "🏗️", title: "System Design", topics: ["Architecture", "Scalability", "Trade-offs", "CAP Theorem"] },
  { emoji: "🗣️", title: "Behavioral", topics: ["STAR Method", "Leadership", "Conflict", "Growth Mindset"] },
];

export default function HowItWorksPage() {
  return (
    <main className="min-h-screen bg-background text-on-background font-inter">
      <Header />

      {/* Hero */}
      <section className="text-center px-6 py-20 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-tertiary/30 bg-tertiary/10 text-tertiary text-sm font-medium mb-8">
          <Zap size={14} /> How AirInt Works
        </div>
        <h1 className="font-poppins text-5xl md:text-6xl font-bold leading-tight mb-6">
          From nervous to <span className="gradient-text">interview-ready</span>
        </h1>
        <p className="text-lg text-on-background/60 max-w-2xl mx-auto mb-10">
          AirInt simulates real interview conversations using advanced AI — then gives you the
          structured feedback you need to improve with every session.
        </p>
        <Link href="/interview/setup">
          <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-tertiary text-white font-semibold hover:bg-tertiary/90 transition-all">
            Try a Free Interview <ArrowRight size={18} />
          </button>
        </Link>
      </section>

      {/* Steps */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <div className="space-y-12">
          {steps.map((step, i) => (
            <div key={step.n} className={`flex flex-col md:flex-row gap-8 items-start ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              <div className="md:w-1/2">
                <div className="p-8 rounded-3xl border border-outline/20 bg-surface h-full card-hover">
                  <div className="w-14 h-14 rounded-2xl bg-tertiary/15 flex items-center justify-center text-tertiary mb-5">
                    {step.icon}
                  </div>
                  <div className="text-xs font-bold text-tertiary uppercase tracking-wider mb-2">{step.n}</div>
                  <h3 className="font-poppins text-2xl font-bold mb-3">{step.title}</h3>
                  <p className="text-on-background/70 leading-relaxed text-sm mb-5">{step.desc}</p>
                  <ul className="space-y-2">
                    {step.detail.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-on-background/70">
                        <CheckCircle size={14} className="text-tertiary mt-0.5 shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="md:w-1/2 flex items-center justify-center">
                <div className="w-full max-w-sm p-6 rounded-2xl border border-tertiary/20 bg-tertiary/5 aspect-square flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-7xl font-poppins font-black text-tertiary/15 mb-4">{step.n}</div>
                    <div className="text-tertiary">{step.icon}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Role tracks */}
      <section className="py-24 px-6 bg-surface/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-poppins text-4xl font-bold mb-3">Tracks for every role</h2>
            <p className="text-on-background/60">Specialized interview paths tailored to each job function.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {roles.map((r) => (
              <Link key={r.title} href={`/interview/setup?track=${r.title.toLowerCase().replace(" ", "-")}`}>
                <div className="p-5 rounded-2xl border border-outline/20 bg-surface hover:border-tertiary/40 transition-colors cursor-pointer card-hover">
                  <div className="text-3xl mb-3">{r.emoji}</div>
                  <h3 className="font-semibold text-sm mb-2">{r.title}</h3>
                  <div className="flex flex-wrap gap-1">
                    {r.topics.map((t) => (
                      <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-surface-variant/40 text-on-background/50">{t}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-poppins text-4xl font-bold text-center mb-12">Built to help you succeed</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="p-5 rounded-2xl border border-outline/20 bg-surface">
                <div className="w-9 h-9 rounded-xl bg-tertiary/15 flex items-center justify-center text-tertiary mb-3">
                  {f.icon}
                </div>
                <h3 className="font-semibold text-sm mb-1.5">{f.title}</h3>
                <p className="text-xs text-on-background/60 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center rounded-3xl border border-tertiary/30 bg-tertiary/8 p-12">
          <Mic size={40} className="mx-auto text-tertiary mb-6" />
          <h2 className="font-poppins text-4xl font-bold mb-4">Start your first session now</h2>
          <p className="text-on-background/60 mb-8 max-w-lg mx-auto">
            No account required for your first interview. Experience the AI interviewer risk-free in under 2 minutes.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/interview/setup">
              <button className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-tertiary text-white font-semibold hover:bg-tertiary/90 transition-all">
                Start Free Interview <ArrowRight size={18} />
              </button>
            </Link>
            <Link href="/pricing">
              <button className="flex items-center gap-2 px-8 py-3.5 rounded-full border border-outline/40 font-semibold hover:border-tertiary transition-all">
                See Pricing
              </button>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
