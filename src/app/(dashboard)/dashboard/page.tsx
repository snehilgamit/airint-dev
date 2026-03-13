"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ChevronLeft, ChevronRight, Mic, LayoutDashboard,
  PlayCircle, BookOpen, FileText, Search, Calculator,
  MessageCircle, UserCheck, Clipboard, Settings, User,
  TrendingUp, Clock, Target, Award, Plus, ArrowRight,
  BarChart2, CheckCircle, Star, Zap
} from "lucide-react";
import ThemeSwitcher from "@/components/ThemeSwitcher/ThemeSwitcher";

// ─── Sidebar config ──────────────────────────────────────────────────
const sidebarSections = [
  {
    label: "Overview",
    items: [
      { id: "dashboard", title: "Dashboard", icon: LayoutDashboard },
    ],
  },
  {
    label: "Interview",
    items: [
      { id: "mock", title: "Mock Interview", icon: PlayCircle },
      { id: "prep", title: "Preparation Hub", icon: BookOpen },
      { id: "history", title: "Interview History", icon: Clock },
    ],
  },
  {
    label: "Tools",
    items: [
      { id: "resume", title: "Resume Analyzer", icon: FileText },
      { id: "question-bank", title: "Question Bank", icon: Clipboard },
      { id: "job-hunter", title: "AI Job Hunter", icon: Search },
      { id: "salary", title: "Salary Calculator", icon: Calculator },
      { id: "coach", title: "AI Career Coach", icon: UserCheck },
      { id: "chat", title: "AI Chat", icon: MessageCircle },
    ],
  },
  {
    label: "Account",
    items: [
      { id: "profile", title: "Profile", icon: User },
      { id: "settings", title: "Settings", icon: Settings },
    ],
  },
];

// ─── Mock data ───────────────────────────────────────────────────────
const recentInterviews = [
  { id: "1", role: "Frontend Engineer", company: "Google", score: 82, date: "Mar 11", duration: "24 min", status: "completed" },
  { id: "2", role: "Full Stack Developer", company: "Stripe", score: 76, date: "Mar 9", duration: "18 min", status: "completed" },
  { id: "3", role: "React Engineer", company: "Meta", score: 91, date: "Mar 6", duration: "31 min", status: "completed" },
];

const quickStartTracks = [
  { id: "js", title: "JavaScript", icon: "⚡", color: "bg-yellow-500/15 border-yellow-500/30 text-yellow-600" },
  { id: "ds", title: "Data Structures", icon: "🧮", color: "bg-blue-500/15 border-blue-500/30 text-blue-600" },
  { id: "system", title: "System Design", icon: "🏗️", color: "bg-purple-500/15 border-purple-500/30 text-purple-600" },
  { id: "behavioral", title: "Behavioral", icon: "🗣️", color: "bg-green-500/15 border-green-500/30 text-green-600" },
  { id: "pm", title: "Product Manager", icon: "🎯", color: "bg-orange-500/15 border-orange-500/30 text-orange-600" },
  { id: "python", title: "Python", icon: "🐍", color: "bg-teal-500/15 border-teal-500/30 text-teal-600" },
];

const tips = [
  "Structure behavioral answers with STAR: Situation, Task, Action, Result.",
  "For system design, start with clarifying requirements before jumping to solutions.",
  "Use 'think aloud' technique — interviewers value seeing your reasoning process.",
  "Pause 5–10 seconds before answering tough questions. It shows composure.",
];

// ─── Component ───────────────────────────────────────────────────────
export default function DashboardPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [tipIndex] = useState(Math.floor(Math.random() * tips.length));

  return (
    <div className="flex w-full h-screen overflow-hidden bg-background text-on-background font-inter">
      {/* ── Sidebar ── */}
      <aside
        className={`${collapsed ? "w-[64px]" : "w-[260px]"} h-full border-r border-outline/20 flex flex-col transition-[width] duration-300 shrink-0`}
      >
        {/* Sidebar header */}
        <div className="flex items-center justify-between h-[60px] px-3 border-b border-outline/20">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-tertiary flex items-center justify-center">
                <Mic size={14} className="text-white" />
              </div>
              <span className="font-poppins font-bold text-base">AirInt</span>
            </Link>
          )}
          <button
            onClick={() => setCollapsed((p) => !p)}
            className="w-8 h-8 rounded-lg bg-surface border border-outline/30 flex items-center justify-center hover:border-tertiary transition-colors ml-auto"
          >
            {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
          </button>
        </div>

        {/* Nav items */}
        <div className="flex-1 overflow-y-auto py-3 px-2">
          {sidebarSections.map((section) => (
            <div key={section.label} className="mb-4">
              {!collapsed && (
                <p className="text-[10px] uppercase font-semibold text-on-background/30 px-2 mb-1.5 tracking-wider">
                  {section.label}
                </p>
              )}
              <div className="space-y-0.5">
                {section.items.map(({ id, title, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`w-full flex items-center gap-2.5 px-2 py-2 rounded-xl text-sm transition-all duration-150 group relative
                      ${activeTab === id
                        ? "bg-tertiary text-white font-medium"
                        : "hover:bg-surface text-on-background/70 hover:text-on-background"
                      }`}
                  >
                    <Icon size={16} strokeWidth={1.5} className="shrink-0" />
                    {!collapsed && <span>{title}</span>}
                    {collapsed && (
                      <span className="absolute left-full ml-3 bg-surface border border-outline/30 text-on-background text-xs px-2.5 py-1.5 rounded-lg hidden group-hover:block whitespace-nowrap shadow-lg z-50">
                        {title}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom user */}
        <div className="p-3 border-t border-outline/20">
          <div className={`flex items-center gap-2.5 p-2 rounded-xl hover:bg-surface transition-colors cursor-pointer`}>
            <div className="w-8 h-8 rounded-full bg-tertiary/20 border border-tertiary/30 flex items-center justify-center text-tertiary text-xs font-bold shrink-0">AJ</div>
            {!collapsed && (
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">Alex Johnson</p>
                <p className="text-xs text-on-background/40 truncate">Pro Plan</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="flex-1 overflow-y-auto">
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between h-[60px] px-6 border-b border-outline/20 bg-background/90 backdrop-blur">
          <div className="text-base font-semibold capitalize">{activeTab.replace("-", " ")}</div>
          <div className="flex items-center gap-3">
            <ThemeSwitcher />
            <Link href="/interview/setup">
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-tertiary text-white text-sm font-medium hover:bg-tertiary/90 transition-colors">
                <Mic size={14} />
                Start Interview
              </button>
            </Link>
          </div>
        </div>

        <div className="p-6 max-w-6xl">
          {/* ── Welcome banner ── */}
          <div className="rounded-2xl bg-gradient-to-r from-tertiary/20 to-tertiary/5 border border-tertiary/20 p-6 mb-6 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-tertiary uppercase tracking-wider mb-1">Daily Tip</p>
              <p className="text-sm text-on-background/80 max-w-lg">{tips[tipIndex]}</p>
            </div>
            <Zap size={32} className="text-tertiary shrink-0 opacity-60" />
          </div>

          {/* ── Stats row ── */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: "Sessions This Week", value: "7", icon: <Mic size={16} />, delta: "+3 vs last week" },
              { label: "Avg Score", value: "83", icon: <BarChart2 size={16} />, delta: "+5 points" },
              { label: "Hours Practiced", value: "4.2h", icon: <Clock size={16} />, delta: "This week" },
              { label: "Streak", value: "5 days", icon: <TrendingUp size={16} />, delta: "Keep it up!" },
            ].map((s) => (
              <div key={s.label} className="p-4 rounded-2xl border border-outline/20 bg-surface">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs text-on-background/50">{s.label}</p>
                  <div className="text-tertiary">{s.icon}</div>
                </div>
                <p className="text-2xl font-bold font-poppins">{s.value}</p>
                <p className="text-xs text-on-background/40 mt-1">{s.delta}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* ── Quick Start ── */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold">Quick Start</h2>
                <Link href="/interview/setup" className="text-xs text-tertiary hover:underline flex items-center gap-1">
                  All tracks <ArrowRight size={12} />
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                {quickStartTracks.map((t) => (
                  <Link key={t.id} href={`/interview/setup?track=${t.id}`}>
                    <div className={`p-4 rounded-xl border ${t.color} cursor-pointer hover:scale-[1.02] transition-transform`}>
                      <div className="text-2xl mb-2">{t.icon}</div>
                      <p className="text-sm font-medium">{t.title}</p>
                      <p className="text-xs opacity-70 mt-0.5">Start interview →</p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Recent sessions */}
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold">Recent Sessions</h2>
                <button className="text-xs text-tertiary hover:underline flex items-center gap-1">
                  View all <ArrowRight size={12} />
                </button>
              </div>
              <div className="space-y-2">
                {recentInterviews.map((iv) => (
                  <div key={iv.id} className="flex items-center justify-between p-4 rounded-xl border border-outline/20 bg-surface hover:border-tertiary/30 transition-colors cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-tertiary/15 flex items-center justify-center text-tertiary">
                        <Mic size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{iv.role}</p>
                        <p className="text-xs text-on-background/50">{iv.company} · {iv.date} · {iv.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className={`text-sm font-bold ${iv.score >= 85 ? "text-green-500" : iv.score >= 70 ? "text-yellow-500" : "text-red-500"}`}>
                        {iv.score}%
                      </div>
                      <Link href={`/interview/${iv.id}/results`}>
                        <button className="text-xs px-3 py-1.5 rounded-lg border border-outline/30 hover:border-tertiary transition-colors">
                          Review
                        </button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── Right column ── */}
            <div className="space-y-5">
              {/* Score overview */}
              <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <Target size={14} className="text-tertiary" />
                  Performance Overview
                </h3>
                <div className="flex items-center justify-center mb-4">
                  <div className="relative">
                    <svg width="100" height="100" className="-rotate-90">
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" className="text-outline/20" strokeWidth="8" />
                      <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" className="text-tertiary" strokeWidth="8"
                        strokeDasharray="283" strokeDashoffset={283 - (283 * 83) / 100} strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-2xl font-bold">83</div>
                        <div className="text-[10px] text-on-background/40">avg score</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  {[
                    { label: "Communication", val: 88 },
                    { label: "Technical", val: 79 },
                    { label: "Problem Solving", val: 83 },
                  ].map((s) => (
                    <div key={s.label}>
                      <div className="flex justify-between text-xs text-on-background/60 mb-1">
                        <span>{s.label}</span><span>{s.val}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-outline/20">
                        <div className="h-full rounded-full bg-tertiary" style={{ width: `${s.val}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <Award size={14} className="text-tertiary" />
                  Achievements
                </h3>
                <div className="space-y-3">
                  {[
                    { icon: "🔥", title: "5-Day Streak", desc: "Practiced 5 days in a row" },
                    { icon: "⭐", title: "First 90+ Score", desc: "Scored 91% on React interview" },
                    { icon: "🎯", title: "10 Sessions Done", desc: "Completed 10 mock interviews" },
                  ].map((a) => (
                    <div key={a.title} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-tertiary/10 flex items-center justify-center text-base">{a.icon}</div>
                      <div>
                        <p className="text-xs font-semibold">{a.title}</p>
                        <p className="text-xs text-on-background/40">{a.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upgrade nudge */}
              <div className="p-5 rounded-2xl border border-tertiary/20 bg-tertiary/8">
                <Star size={18} className="text-tertiary mb-2" />
                <p className="text-sm font-semibold mb-1">Upgrade to Pro</p>
                <p className="text-xs text-on-background/60 mb-3">Unlimited interviews, advanced feedback, and more.</p>
                <Link href="/pricing">
                  <button className="w-full py-2 rounded-xl bg-tertiary text-white text-xs font-semibold hover:bg-tertiary/90 transition-colors">
                    View Plans →
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
