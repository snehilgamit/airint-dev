"use client";
import Link from "next/link";
import { Header } from "@/components/Header/Header";
import {
  Mic, Brain, BarChart2, FileText, ChevronRight,
  Play, Star, Users, Award, CheckCircle, ArrowRight,
  Zap, Target, TrendingUp, Shield
} from "lucide-react";

const stats = [
  { value: "50K+", label: "Interviews Conducted" },
  { value: "92%", label: "Success Rate" },
  { value: "500+", label: "Companies Covered" },
  { value: "4.9★", label: "Average Rating" },
];

const features = [
  {
    icon: <Mic size={24} />,
    title: "Real-Time AI Interviewer",
    desc: "Speak naturally with our AI interviewer. It listens, responds, and adapts questions based on your answers — just like a real interview.",
  },
  {
    icon: <Brain size={24} />,
    title: "Smart Feedback Engine",
    desc: "Receive instant, structured feedback on communication, technical accuracy, confidence, and pacing after every session.",
  },
  {
    icon: <BarChart2 size={24} />,
    title: "Progress Analytics",
    desc: "Track your improvement across sessions with detailed score trends, strength maps, and personalized action plans.",
  },
  {
    icon: <FileText size={24} />,
    title: "Resume-Aware Questions",
    desc: "Upload your resume and the AI tailors interview questions to your exact experience, skills, and target role.",
  },
  {
    icon: <Target size={24} />,
    title: "Role-Specific Tracks",
    desc: "Choose from 30+ interview tracks: Software Engineering, Data Science, Product Management, Design, and more.",
  },
  {
    icon: <Zap size={24} />,
    title: "Instant Session Start",
    desc: "No scheduling, no waiting. Start a mock interview in under 10 seconds anytime, anywhere, on any device.",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Choose Your Role",
    desc: "Select the job role, company type, and difficulty level you want to practice for.",
  },
  {
    step: "02",
    title: "Talk to the AI",
    desc: "Answer questions naturally using your microphone. The AI listens, transcribes, and responds in real time.",
  },
  {
    step: "03",
    title: "Get Scored",
    desc: "Receive a detailed report with scores, specific feedback, and recommended resources after each session.",
  },
  {
    step: "04",
    title: "Level Up",
    desc: "Repeat targeted sessions, track trends on your dashboard, and ace the real thing.",
  },
];

const testimonials = [
  {
    name: "Ayaan Mehta",
    role: "Software Engineer @ Google",
    avatar: "AM",
    rating: 5,
    text: "AirInt was the single biggest factor in my Google offer. The real-time AI felt like a genuine interviewer — tough but fair. My communication score jumped 40 points in 2 weeks.",
  },
  {
    name: "Priya Sharma",
    role: "Product Manager @ Stripe",
    avatar: "PS",
    rating: 5,
    text: "The resume-aware questions blew me away. Every session felt customised to my exact background. I walked into my Stripe interview with zero nerves.",
  },
  {
    name: "Marcus Williams",
    role: "Data Scientist @ Meta",
    avatar: "MW",
    rating: 5,
    text: "I tried five other platforms before AirInt. Nothing compares. The feedback depth, the voice quality, the analytics — it's the real deal.",
  },
];

const companies = [
  "Google", "Meta", "Amazon", "Microsoft", "Stripe",
  "Notion", "Figma", "Airbnb", "Netflix", "Uber",
];

export default function Home() {
  return (
    <main className="w-full bg-background text-on-background font-inter overflow-x-hidden">
      <Header />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative min-h-[calc(100vh-94px)] flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        {/* background blobs */}
        <div className="absolute top-[-120px] right-[-80px] w-[500px] h-[500px] rounded-full bg-tertiary/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-100px] left-[-60px] w-[400px] h-[400px] rounded-full bg-primary/10 blur-[80px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-tertiary/30 bg-tertiary/10 text-tertiary text-sm font-medium mb-8 fade-up">
            <Zap size={14} />
            AI-Powered Mock Interviews — Now Live
          </div>

          <h1 className="font-poppins text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight fade-up fade-up-delay-1">
            Ace Every
            <br />
            <span className="gradient-text">Interview</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-on-background/60 max-w-2xl mx-auto fade-up fade-up-delay-2">
            Practice with an AI that sounds, adapts, and challenges you like a real interviewer.
            Get instant feedback, track your growth, and land the job you deserve.
          </p>

          <div className="mt-10 flex flex-wrap gap-4 justify-center fade-up fade-up-delay-3">
            <Link href="/sign-up">
              <button className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-tertiary text-white font-semibold hover:bg-tertiary/90 transition-all duration-200 shadow-lg hover:shadow-tertiary/30">
                Start Free Interview
                <ArrowRight size={18} />
              </button>
            </Link>
            <Link href="/how-it-works">
              <button className="flex items-center gap-2 px-8 py-3.5 rounded-full border border-outline bg-surface text-on-surface font-semibold hover:border-tertiary transition-all duration-200">
                <Play size={16} className="fill-current" />
                See How It Works
              </button>
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-on-background/50 fade-up fade-up-delay-4">
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-tertiary" /> No credit card required</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-tertiary" /> Free 3 interviews</span>
            <span className="flex items-center gap-1.5"><CheckCircle size={14} className="text-tertiary" /> Works on any device</span>
          </div>
        </div>
      </section>

      {/* ── Marquee ───────────────────────────────────────────────────── */}
      <div className="marquee-container border-y border-white/10">
        <div className="marquee-track gap-12">
          {[...companies, ...companies].map((c, i) => (
            <span key={i} className="marquee-content px-8 text-sm font-semibold tracking-widest uppercase opacity-70">
              {c}
            </span>
          ))}
        </div>
      </div>

      {/* ── Stats ─────────────────────────────────────────────────────── */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl md:text-5xl font-bold font-poppins gradient-text">{s.value}</div>
              <div className="mt-2 text-sm text-on-background/60">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ──────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-surface/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-poppins text-4xl md:text-5xl font-bold">Everything you need to<br /><span className="gradient-text">get hired faster</span></h2>
            <p className="mt-4 text-on-background/60 max-w-xl mx-auto">A complete interview prep platform — from practice to performance insights.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="card-hover p-6 rounded-2xl border border-outline/30 bg-surface hover:border-tertiary/40 transition-colors duration-200">
                <div className="w-10 h-10 rounded-xl bg-tertiary/15 flex items-center justify-center text-tertiary mb-4">{f.icon}</div>
                <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
                <p className="text-sm text-on-background/60 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ──────────────────────────────────────────────── */}
      <section className="py-24 px-6" id="how-it-works">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-poppins text-4xl md:text-5xl font-bold">How <span className="gradient-text">AirInt</span> works</h2>
            <p className="mt-4 text-on-background/60">From sign-up to job offer in four simple steps.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {howItWorks.map((h, i) => (
              <div key={h.step} className="relative">
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-7 left-[calc(100%-8px)] w-full h-[2px] bg-gradient-to-r from-tertiary/40 to-transparent z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-tertiary/15 border border-tertiary/30 flex items-center justify-center text-tertiary font-bold text-sm mb-4">{h.step}</div>
                  <h3 className="font-semibold text-lg mb-2">{h.title}</h3>
                  <p className="text-sm text-on-background/60 leading-relaxed">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interview preview ─────────────────────────────────────────── */}
      <section className="py-16 px-6 bg-surface/50">
        <div className="max-w-4xl mx-auto rounded-3xl border border-outline/30 bg-surface overflow-hidden shadow-xl">
          <div className="p-6 border-b border-outline/20 flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-3 text-xs text-on-background/40 font-mono">airint.app — live interview session</span>
          </div>
          <div className="p-8 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="w-24 h-24 mx-auto rounded-2xl bg-tertiary/20 border-2 border-tertiary/40 flex items-center justify-center mb-4 pulse-ring">
                <Mic size={36} className="text-tertiary" />
              </div>
              <div className="text-center">
                <div className="flex justify-center gap-1.5 mb-3">
                  {[1,2,3,4,5].map(i => (
                    <div key={i} className="wave-bar w-1.5 h-8 rounded-full bg-tertiary" style={{animationDelay: `${i * 0.15}s`}} />
                  ))}
                </div>
                <p className="text-xs text-on-background/50">AI Interviewer — Speaking</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-tertiary/10 border border-tertiary/20">
                <p className="text-sm font-medium text-tertiary mb-1">AI Interviewer</p>
                <p className="text-sm text-on-background/80">"Tell me about a time you had to debug a complex system issue under pressure. Walk me through your approach."</p>
              </div>
              <div className="p-4 rounded-xl bg-surface-variant/40 border border-outline/20">
                <p className="text-sm font-medium text-on-background/50 mb-1">You</p>
                <div className="flex gap-1">
                  <span className="typing-dot text-tertiary text-xl font-bold">•</span>
                  <span className="typing-dot text-tertiary text-xl font-bold">•</span>
                  <span className="typing-dot text-tertiary text-xl font-bold">•</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <span className="text-xs px-2.5 py-1 rounded-full bg-surface-variant/50 border border-outline/20 text-on-background/60">Behavioral</span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-surface-variant/50 border border-outline/20 text-on-background/60">Problem Solving</span>
                <span className="text-xs px-2.5 py-1 rounded-full bg-tertiary/15 border border-tertiary/30 text-tertiary">● Live</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-poppins text-4xl md:text-5xl font-bold">Loved by <span className="gradient-text">job seekers</span></h2>
            <p className="mt-4 text-on-background/60">Real results from real people who landed their dream jobs.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="card-hover p-6 rounded-2xl border border-outline/30 bg-surface">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-on-background/80 leading-relaxed mb-5">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-tertiary/20 border border-tertiary/30 flex items-center justify-center text-tertiary text-xs font-bold">{t.avatar}</div>
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-on-background/50">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center rounded-3xl border border-tertiary/30 bg-tertiary/8 p-12">
          <Award size={40} className="mx-auto text-tertiary mb-6" />
          <h2 className="font-poppins text-4xl md:text-5xl font-bold mb-4">Ready to get hired?</h2>
          <p className="text-on-background/60 mb-8 max-w-lg mx-auto">Join 50,000+ professionals who sharpened their interview skills with AirInt. Your first 3 interviews are completely free.</p>
          <Link href="/sign-up">
            <button className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-tertiary text-white font-semibold text-lg hover:bg-tertiary/90 transition-all duration-200 shadow-lg hover:shadow-tertiary/30">
              Get Started Free
              <ChevronRight size={20} />
            </button>
          </Link>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <footer className="border-t border-outline/20 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="font-poppins font-bold text-xl mb-3">AirInt</div>
              <p className="text-sm text-on-background/50 leading-relaxed">AI-powered mock interviews to help you land your dream job faster.</p>
            </div>
            <div>
              <p className="font-semibold text-sm mb-3">Product</p>
              <ul className="space-y-2 text-sm text-on-background/60">
                <li><Link href="/how-it-works" className="hover:text-tertiary transition-colors">How it works</Link></li>
                <li><Link href="/pricing" className="hover:text-tertiary transition-colors">Pricing</Link></li>
                <li><Link href="/dashboard" className="hover:text-tertiary transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-sm mb-3">Tools</p>
              <ul className="space-y-2 text-sm text-on-background/60">
                <li><Link href="/tools/resume" className="hover:text-tertiary transition-colors">Resume Analyzer</Link></li>
                <li><Link href="/interview/setup" className="hover:text-tertiary transition-colors">Mock Interview</Link></li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-sm mb-3">Company</p>
              <ul className="space-y-2 text-sm text-on-background/60">
                <li><Link href="/how-it-works" className="hover:text-tertiary transition-colors">About</Link></li>
                <li><span className="hover:text-tertiary transition-colors cursor-pointer">Blog</span></li>
                <li><span className="hover:text-tertiary transition-colors cursor-pointer">Contact</span></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-outline/20 text-xs text-on-background/40">
            <span>© 2026 AirInt. All rights reserved.</span>
            <div className="flex gap-6">
              <span className="cursor-pointer hover:text-on-background transition-colors">Privacy Policy</span>
              <span className="cursor-pointer hover:text-on-background transition-colors">Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
