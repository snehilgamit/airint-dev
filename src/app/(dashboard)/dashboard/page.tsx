"use client";
import Link from "next/link";
import { useState } from "react";
import {
  ChevronLeft, ChevronRight, Mic, LayoutDashboard,
  PlayCircle, BookOpen, FileText, Search, Calculator,
  MessageCircle, UserCheck, Clipboard, Settings, User,
  TrendingUp, Clock, Target, Award, ArrowRight,
  BarChart2, CheckCircle, Zap, LogOut, Bell, Filter,
  Download, Send, Plus, Briefcase, MapPin, DollarSign,
  Calendar, RefreshCw, Sparkles, PenLine,
  BookMarked, Code2, Layers, Star, Brain, ExternalLink,
  Info, AlertCircle, Globe, Mail, Phone,
  Lock, Eye, EyeOff, Trash2, Upload, XCircle,
  Cpu, TrendingDown
} from "lucide-react";
import ThemeSwitcher from "@/components/ThemeSwitcher/ThemeSwitcher";

type Section =
  | "dashboard" | "mock" | "prep" | "history"
  | "resume" | "question-bank" | "job-hunter" | "salary" | "coach" | "chat"
  | "profile" | "settings";

const sidebarSections = [
  { label: "Overview", items: [{ id: "dashboard" as Section, title: "Dashboard", icon: LayoutDashboard }] },
  { label: "Interview", items: [
    { id: "mock" as Section, title: "Mock Interview", icon: PlayCircle },
    { id: "prep" as Section, title: "Preparation Hub", icon: BookOpen },
    { id: "history" as Section, title: "Interview History", icon: Clock },
  ]},
  { label: "Tools", items: [
    { id: "resume" as Section, title: "Resume Analyzer", icon: FileText },
    { id: "question-bank" as Section, title: "Question Bank", icon: Clipboard },
    { id: "job-hunter" as Section, title: "AI Job Hunter", icon: Search },
    { id: "salary" as Section, title: "Salary Calculator", icon: Calculator },
    { id: "coach" as Section, title: "AI Career Coach", icon: UserCheck },
    { id: "chat" as Section, title: "AI Chat", icon: MessageCircle },
  ]},
  { label: "Account", items: [
    { id: "profile" as Section, title: "Profile", icon: User },
    { id: "settings" as Section, title: "Settings", icon: Settings },
  ]},
];

const recentInterviews = [
  { id: "1", role: "Frontend Engineer", company: "Google", score: 82, date: "Mar 11", duration: "24 min", type: "Technical" },
  { id: "2", role: "Full Stack Developer", company: "Stripe", score: 76, date: "Mar 9", duration: "18 min", type: "Behavioral" },
  { id: "3", role: "React Engineer", company: "Meta", score: 91, date: "Mar 6", duration: "31 min", type: "Technical" },
  { id: "4", role: "Backend Developer", company: "Amazon", score: 68, date: "Mar 3", duration: "22 min", type: "System Design" },
  { id: "5", role: "Product Engineer", company: "Notion", score: 85, date: "Feb 28", duration: "27 min", type: "Mixed" },
];

const quickStartTracks = [
  { id: "js", title: "JavaScript", subtitle: "ES6+, async, closures", borderColor: "border-yellow-500/30", textColor: "text-yellow-600 dark:text-yellow-400", bg: "bg-yellow-500/8", dot: "bg-yellow-500" },
  { id: "ds", title: "Data Structures", subtitle: "Arrays, trees, graphs", borderColor: "border-blue-500/30", textColor: "text-blue-600 dark:text-blue-400", bg: "bg-blue-500/8", dot: "bg-blue-500" },
  { id: "system", title: "System Design", subtitle: "Scale, architecture", borderColor: "border-purple-500/30", textColor: "text-purple-600 dark:text-purple-400", bg: "bg-purple-500/8", dot: "bg-purple-500" },
  { id: "behavioral", title: "Behavioral", subtitle: "STAR method, culture", borderColor: "border-green-500/30", textColor: "text-green-600 dark:text-green-400", bg: "bg-green-500/8", dot: "bg-green-500" },
  { id: "pm", title: "Product Manager", subtitle: "Strategy, metrics", borderColor: "border-orange-500/30", textColor: "text-orange-600 dark:text-orange-400", bg: "bg-orange-500/8", dot: "bg-orange-500" },
  { id: "python", title: "Python", subtitle: "OOP, algorithms", borderColor: "border-teal-500/30", textColor: "text-teal-600 dark:text-teal-400", bg: "bg-teal-500/8", dot: "bg-teal-500" },
];

const tips = [
  "Structure behavioral answers with STAR: Situation, Task, Action, Result.",
  "For system design, start with clarifying requirements before jumping to solutions.",
  "Use think-aloud technique — interviewers value seeing your reasoning process.",
  "Pause 5-10 seconds before answering tough questions. It shows composure.",
];

const weeklyActivity = [
  { day: "Mon", sessions: 2 }, { day: "Tue", sessions: 1 }, { day: "Wed", sessions: 3 },
  { day: "Thu", sessions: 0 }, { day: "Fri", sessions: 2 }, { day: "Sat", sessions: 1 }, { day: "Sun", sessions: 2 },
];

const prepTopics = [
  { title: "JavaScript Fundamentals", progress: 72, total: 40, done: 29, category: "Technical", difficulty: "Medium" },
  { title: "System Design Basics", progress: 45, total: 25, done: 11, category: "Design", difficulty: "Hard" },
  { title: "Behavioral Questions", progress: 88, total: 30, done: 26, category: "Soft Skills", difficulty: "Easy" },
  { title: "React & State Management", progress: 60, total: 35, done: 21, category: "Technical", difficulty: "Medium" },
  { title: "Data Structures & Algorithms", progress: 33, total: 50, done: 17, category: "CS Fundamentals", difficulty: "Hard" },
  { title: "Leadership & Collaboration", progress: 90, total: 20, done: 18, category: "Soft Skills", difficulty: "Easy" },
];

const questionBankData = [
  { id: 1, question: "What is the difference between == and === in JavaScript?", category: "JavaScript", difficulty: "Easy", saved: true },
  { id: 2, question: "Explain the concept of closure in JavaScript with an example.", category: "JavaScript", difficulty: "Medium", saved: false },
  { id: 3, question: "Design a URL shortener system like bit.ly.", category: "System Design", difficulty: "Hard", saved: true },
  { id: 4, question: "Tell me about a time you disagreed with your manager.", category: "Behavioral", difficulty: "Medium", saved: false },
  { id: 5, question: "Implement a function to reverse a linked list.", category: "Data Structures", difficulty: "Medium", saved: true },
  { id: 6, question: "Explain the difference between SQL and NoSQL databases.", category: "Databases", difficulty: "Easy", saved: false },
  { id: 7, question: "How would you design a distributed messaging queue?", category: "System Design", difficulty: "Hard", saved: false },
  { id: 8, question: "Describe a project where you had to learn something new quickly.", category: "Behavioral", difficulty: "Easy", saved: true },
];

const jobListings = [
  { id: 1, title: "Senior Frontend Engineer", company: "Figma", location: "San Francisco, CA", type: "Full-time", salary: "$160k-$200k", posted: "2d ago", match: 94 },
  { id: 2, title: "Full Stack Developer", company: "Notion", location: "Remote", type: "Full-time", salary: "$140k-$175k", posted: "3d ago", match: 88 },
  { id: 3, title: "React Developer", company: "Linear", location: "New York, NY", type: "Full-time", salary: "$130k-$165k", posted: "5d ago", match: 82 },
  { id: 4, title: "Software Engineer II", company: "Vercel", location: "Remote", type: "Full-time", salary: "$150k-$185k", posted: "1w ago", match: 79 },
  { id: 5, title: "Product Engineer", company: "Loom", location: "San Francisco, CA", type: "Contract", salary: "$120k-$145k", posted: "1w ago", match: 71 },
];

const salaryRoles = ["Software Engineer", "Senior Engineer", "Staff Engineer", "Engineering Manager", "Frontend Developer", "Backend Developer", "Full Stack Developer", "DevOps Engineer"];
const salaryExperience = ["0-1 year", "1-3 years", "3-5 years", "5-8 years", "8-12 years", "12+ years"];
const salaryLocations = ["San Francisco", "New York", "Seattle", "Austin", "Chicago", "Remote (US)", "London", "Berlin"];

const pageTitles: Record<Section, string> = {
  dashboard: "Dashboard", mock: "Mock Interview", prep: "Preparation Hub",
  history: "Interview History", resume: "Resume Analyzer", "question-bank": "Question Bank",
  "job-hunter": "AI Job Hunter", salary: "Salary Calculator", coach: "AI Career Coach",
  chat: "AI Chat", profile: "Profile", settings: "Settings",
};

// ─── Dashboard Home ───────────────────────────────────────────────────
function DashboardHome({ tipIndex }: { tipIndex: number }) {
  const maxSessions = Math.max(...weeklyActivity.map(d => d.sessions));
  return (
    <div className="p-6 max-w-6xl">
      <div className="rounded-2xl bg-gradient-to-r from-tertiary/15 to-tertiary/5 border border-tertiary/20 p-5 mb-6 flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold text-tertiary uppercase tracking-widest mb-1.5">Daily Tip</p>
          <p className="text-sm text-on-background/80 max-w-lg leading-relaxed">{tips[tipIndex]}</p>
        </div>
        <div className="w-10 h-10 rounded-xl bg-tertiary/15 border border-tertiary/20 flex items-center justify-center shrink-0">
          <Zap size={18} className="text-tertiary" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Sessions This Week", value: "7", icon: Mic, delta: "+3 vs last week", up: true },
          { label: "Avg Score", value: "83", icon: BarChart2, delta: "+5 points", up: true },
          { label: "Hours Practiced", value: "4.2h", icon: Clock, delta: "This week", up: null },
          { label: "Current Streak", value: "5 days", icon: TrendingUp, delta: "Keep it up", up: true },
        ].map((s) => (
          <div key={s.label} className="p-4 rounded-2xl border border-outline/20 bg-surface">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-on-background/50">{s.label}</p>
              <div className="w-7 h-7 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary"><s.icon size={14} /></div>
            </div>
            <p className="text-2xl font-bold font-poppins">{s.value}</p>
            <p className={`text-xs mt-1 flex items-center gap-1 ${s.up === true ? "text-green-500" : "text-on-background/40"}`}>
              {s.up === true && <TrendingUp size={10} />}{s.delta}
            </p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-semibold text-sm">Quick Start</h2>
              <Link href="/interview/setup" className="text-xs text-tertiary hover:underline flex items-center gap-1">All tracks <ArrowRight size={11} /></Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {quickStartTracks.map((t) => (
                <Link key={t.id} href={`/interview/setup?track=${t.id}`}>
                  <div className={`p-4 rounded-xl border ${t.borderColor} ${t.textColor} ${t.bg} cursor-pointer hover:scale-[1.02] transition-transform`}>
                    <div className={`w-2 h-2 rounded-full ${t.dot} mb-3`} />
                    <p className="text-sm font-semibold">{t.title}</p>
                    <p className="text-xs opacity-60 mt-0.5">{t.subtitle}</p>
                    <p className="text-xs mt-2 flex items-center gap-1 opacity-70">Start <ArrowRight size={10} /></p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
            <h3 className="text-sm font-semibold mb-4">Weekly Activity</h3>
            <div className="flex items-end gap-2 h-16">
              {weeklyActivity.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                  <div className="w-full rounded-t-md bg-tertiary/30 hover:bg-tertiary/60 transition-all" style={{ height: `${d.sessions ? (d.sessions / maxSessions) * 100 : 8}%`, minHeight: "4px" }} />
                  <span className="text-[10px] text-on-background/40">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold text-sm">Recent Sessions</h2>
              <button className="text-xs text-tertiary hover:underline flex items-center gap-1">View all <ArrowRight size={11} /></button>
            </div>
            <div className="space-y-2">
              {recentInterviews.slice(0, 3).map((iv) => (
                <div key={iv.id} className="flex items-center justify-between p-4 rounded-xl border border-outline/20 bg-surface hover:border-tertiary/30 transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary"><Mic size={15} /></div>
                    <div>
                      <p className="text-sm font-medium">{iv.role}</p>
                      <p className="text-xs text-on-background/50">{iv.company} · {iv.date} · {iv.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] px-2 py-0.5 rounded-full border border-outline/20 text-on-background/50">{iv.type}</span>
                    <div className={`text-sm font-bold ${iv.score >= 85 ? "text-green-500" : iv.score >= 70 ? "text-yellow-500" : "text-red-500"}`}>{iv.score}%</div>
                    <Link href={`/interview/${iv.id}/results`}><button className="text-xs px-3 py-1.5 rounded-lg border border-outline/30 hover:border-tertiary transition-colors">Review</button></Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-5">
          <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2"><Target size={14} className="text-tertiary" />Performance Overview</h3>
            <div className="flex items-center justify-center mb-4">
              <div className="relative">
                <svg width="100" height="100" className="-rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" className="text-outline/20" strokeWidth="7" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" className="text-tertiary" strokeWidth="7"
                    strokeDasharray="251" strokeDashoffset={251 - (251 * 83) / 100} strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center"><div className="text-2xl font-bold">83</div><div className="text-[10px] text-on-background/40">avg score</div></div>
                </div>
              </div>
            </div>
            <div className="space-y-2.5">
              {[{ label: "Communication", val: 88 }, { label: "Technical", val: 79 }, { label: "Problem Solving", val: 83 }].map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs mb-1"><span className="text-on-background/70">{s.label}</span><span className="font-medium">{s.val}%</span></div>
                  <div className="h-1.5 rounded-full bg-outline/15"><div className="h-full rounded-full bg-tertiary" style={{ width: `${s.val}%` }} /></div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
            <h3 className="text-sm font-semibold mb-4 flex items-center gap-2"><Award size={14} className="text-tertiary" />Achievements</h3>
            <div className="space-y-3">
              {[
                { icon: TrendingUp, title: "5-Day Streak", desc: "Practiced 5 days in a row", cls: "text-orange-500 bg-orange-500/10" },
                { icon: Star, title: "First 90+ Score", desc: "Scored 91% on React interview", cls: "text-yellow-500 bg-yellow-500/10" },
                { icon: CheckCircle, title: "10 Sessions Done", desc: "Completed 10 mock interviews", cls: "text-green-500 bg-green-500/10" },
              ].map((a) => (
                <div key={a.title} className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${a.cls}`}><a.icon size={15} /></div>
                  <div><p className="text-xs font-semibold">{a.title}</p><p className="text-xs text-on-background/40">{a.desc}</p></div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl border border-tertiary/20 bg-tertiary/5">
            <div className="w-8 h-8 rounded-lg bg-tertiary/15 flex items-center justify-center mb-3"><Sparkles size={15} className="text-tertiary" /></div>
            <p className="text-sm font-semibold mb-1">Upgrade to Pro</p>
            <p className="text-xs text-on-background/60 mb-3 leading-relaxed">Unlimited interviews, advanced analytics, AI feedback, and more.</p>
            <Link href="/pricing"><button className="w-full py-2 rounded-xl bg-tertiary text-white text-xs font-semibold hover:bg-tertiary/90 transition-colors">View Plans</button></Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Mock Interview ───────────────────────────────────────────────────
function MockInterviewPanel() {
  const [level, setLevel] = useState("mid");
  const [itype, setItype] = useState("technical");
  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6"><h2 className="text-lg font-semibold mb-1">Start a Mock Interview</h2><p className="text-sm text-on-background/60">Configure your session and practice with the AI interviewer.</p></div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-5">
          <div className="p-5 rounded-2xl border border-outline/20 bg-surface space-y-4">
            <h3 className="text-sm font-semibold">Session Configuration</h3>
            <div>
              <label className="text-xs font-medium text-on-background/60 block mb-1.5">Target Role</label>
              <select className="w-full px-3 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary">
                <option value="">Select a role...</option>
                {["Frontend Developer","Backend Developer","Full Stack Developer","Software Engineer","Data Scientist","Product Manager","DevOps Engineer"].map(r=><option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-on-background/60 block mb-1.5">Experience Level</label>
              <div className="grid grid-cols-3 gap-2">
                {[{id:"junior",label:"Junior"},{id:"mid",label:"Mid-Level"},{id:"senior",label:"Senior"}].map(l=>(
                  <button key={l.id} onClick={()=>setLevel(l.id)} className={`py-2 rounded-xl text-xs font-medium border transition-colors ${level===l.id?"bg-tertiary border-tertiary text-white":"border-outline/30 hover:border-tertiary/50"}`}>{l.label}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-on-background/60 block mb-1.5">Interview Type</label>
              <div className="grid grid-cols-2 gap-2">
                {[{id:"technical",label:"Technical"},{id:"behavioral",label:"Behavioral"},{id:"system",label:"System Design"},{id:"mixed",label:"Mixed"}].map(t=>(
                  <button key={t.id} onClick={()=>setItype(t.id)} className={`py-2 rounded-xl text-xs font-medium border transition-colors ${itype===t.id?"bg-tertiary border-tertiary text-white":"border-outline/30 hover:border-tertiary/50"}`}>{t.label}</button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-on-background/60 block mb-1.5">Duration</label>
              <select className="w-full px-3 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary">
                {["15 minutes","30 minutes","45 minutes","60 minutes"].map(d=><option key={d}>{d}</option>)}
              </select>
            </div>
          </div>
          <Link href="/interview/setup"><button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-tertiary text-white font-semibold text-sm hover:bg-tertiary/90 transition-colors"><Mic size={15} />Launch Interview</button></Link>
        </div>
        <div className="space-y-4">
          <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
            <h3 className="text-sm font-semibold mb-3">What to expect</h3>
            <div className="space-y-3">
              {[{icon:Mic,text:"Speak naturally — the AI listens and responds in real time"},{icon:Brain,text:"Adaptive questions based on your answers and role"},{icon:BarChart2,text:"Instant scoring with detailed feedback after the session"},{icon:FileText,text:"Full transcript available for review anytime"}].map((item,i)=>(
                <div key={i} className="flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary mt-0.5 shrink-0"><item.icon size={13} /></div>
                  <p className="text-xs text-on-background/70 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
            <h3 className="text-sm font-semibold mb-3">Requirements</h3>
            <div className="space-y-2">
              {["Microphone access enabled","Stable internet connection","Quiet environment recommended"].map(r=>(
                <div key={r} className="flex items-center gap-2"><CheckCircle size={13} className="text-green-500 shrink-0" /><p className="text-xs text-on-background/70">{r}</p></div>
              ))}
            </div>
          </div>
          <div className="p-4 rounded-xl border border-tertiary/20 bg-tertiary/5 flex items-start gap-2">
            <Info size={13} className="text-tertiary mt-0.5 shrink-0" />
            <p className="text-xs text-on-background/70 leading-relaxed">Your session is recorded locally for transcript analysis only. No data is shared without your consent.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Preparation Hub ──────────────────────────────────────────────────
function PrepHubPanel() {
  const [filter, setFilter] = useState("All");
  const categories = ["All","Technical","Design","Soft Skills","CS Fundamentals"];
  const filtered = filter==="All" ? prepTopics : prepTopics.filter(t=>t.category===filter);
  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-start justify-between mb-6">
        <div><h2 className="text-lg font-semibold mb-1">Preparation Hub</h2><p className="text-sm text-on-background/60">Structured learning paths to systematically prepare for interviews.</p></div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-outline/30 text-sm hover:border-tertiary transition-colors"><Plus size={14} />New Topic</button>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[{label:"Topics Studied",value:"6",sub:"Active tracks"},{label:"Questions Answered",value:"122",sub:"This month"},{label:"Avg Completion",value:"65%",sub:"Across all topics"}].map(s=>(
          <div key={s.label} className="p-4 rounded-2xl border border-outline/20 bg-surface text-center">
            <p className="text-2xl font-bold font-poppins">{s.value}</p>
            <p className="text-xs font-medium mt-1">{s.label}</p>
            <p className="text-xs text-on-background/40 mt-0.5">{s.sub}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
        {categories.map(c=>(
          <button key={c} onClick={()=>setFilter(c)} className={`px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition-colors ${filter===c?"bg-tertiary border-tertiary text-white":"border-outline/30 hover:border-tertiary/50"}`}>{c}</button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map(topic=>(
          <div key={topic.title} className="p-5 rounded-2xl border border-outline/20 bg-surface hover:border-tertiary/30 transition-colors cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-sm font-semibold">{topic.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] px-2 py-0.5 rounded-full border border-outline/20 text-on-background/50">{topic.category}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${topic.difficulty==="Easy"?"bg-green-500/10 text-green-600":topic.difficulty==="Medium"?"bg-yellow-500/10 text-yellow-600":"bg-red-500/10 text-red-600"}`}>{topic.difficulty}</span>
                </div>
              </div>
              <span className="text-sm font-bold text-tertiary">{topic.progress}%</span>
            </div>
            <div className="h-1.5 rounded-full bg-outline/15 mb-2"><div className="h-full rounded-full bg-tertiary" style={{width:`${topic.progress}%`}} /></div>
            <p className="text-xs text-on-background/50">{topic.done} of {topic.total} questions completed</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Interview History ────────────────────────────────────────────────
function InterviewHistoryPanel() {
  const [filter, setFilter] = useState("All");
  const filtered = filter==="All" ? recentInterviews : recentInterviews.filter(iv=>iv.type===filter);
  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-start justify-between mb-6">
        <div><h2 className="text-lg font-semibold mb-1">Interview History</h2><p className="text-sm text-on-background/60">All your past sessions with scores and feedback.</p></div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-outline/30 text-sm hover:border-tertiary transition-colors"><Download size={14} />Export</button>
      </div>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[{label:"Total Sessions",value:"23"},{label:"Best Score",value:"94%"},{label:"Avg Score",value:"83%"},{label:"Total Time",value:"8.4h"}].map(s=>(
          <div key={s.label} className="p-4 rounded-2xl border border-outline/20 bg-surface text-center">
            <p className="text-xl font-bold font-poppins">{s.value}</p>
            <p className="text-xs text-on-background/50 mt-1">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
        {["All","Technical","Behavioral","System Design","Mixed"].map(f=>(
          <button key={f} onClick={()=>setFilter(f)} className={`px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition-colors ${filter===f?"bg-tertiary border-tertiary text-white":"border-outline/30 hover:border-tertiary/50"}`}>{f}</button>
        ))}
      </div>
      <div className="rounded-2xl border border-outline/20 overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-outline/20 bg-surface">
            {["Role","Company","Type","Date","Duration","Score",""].map(h=>(
              <th key={h} className={`px-5 py-3 text-xs font-semibold text-on-background/50 ${h===""?"":"text-left"}`}>{h}</th>
            ))}
          </tr></thead>
          <tbody>
            {filtered.map((iv,i)=>(
              <tr key={iv.id} className={`border-b border-outline/10 hover:bg-surface/60 transition-colors ${i%2===0?"":"bg-surface/30"}`}>
                <td className="px-5 py-3.5 font-medium text-sm">{iv.role}</td>
                <td className="px-5 py-3.5 text-on-background/60 text-sm">{iv.company}</td>
                <td className="px-5 py-3.5"><span className="text-[10px] px-2 py-0.5 rounded-full border border-outline/20 text-on-background/50">{iv.type}</span></td>
                <td className="px-5 py-3.5 text-on-background/60 text-sm">{iv.date}</td>
                <td className="px-5 py-3.5 text-on-background/60 text-sm">{iv.duration}</td>
                <td className="px-5 py-3.5 text-right"><span className={`text-sm font-bold ${iv.score>=85?"text-green-500":iv.score>=70?"text-yellow-500":"text-red-500"}`}>{iv.score}%</span></td>
                <td className="px-5 py-3.5 text-right"><Link href={`/interview/${iv.id}/results`}><button className="text-xs px-3 py-1.5 rounded-lg border border-outline/30 hover:border-tertiary transition-colors">Review</button></Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Resume Analyzer ──────────────────────────────────────────────────
function ResumeAnalyzerPanel() {
  const [file, setFile] = useState<File|null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6"><h2 className="text-lg font-semibold mb-1">Resume Analyzer</h2><p className="text-sm text-on-background/60">Upload your resume and get AI-powered feedback and scoring.</p></div>
      {!analyzed ? (
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div onDragOver={e=>{e.preventDefault();setIsDragging(true);}} onDragLeave={()=>setIsDragging(false)} onDrop={e=>{e.preventDefault();setIsDragging(false);setFile(e.dataTransfer.files[0]);}}
              className={`rounded-2xl border-2 border-dashed p-10 flex flex-col items-center gap-4 transition-colors ${isDragging?"border-tertiary bg-tertiary/5":"border-outline/30"}`}>
              <div className="w-14 h-14 rounded-2xl bg-tertiary/10 flex items-center justify-center"><Upload size={22} className="text-tertiary" /></div>
              <div className="text-center"><p className="text-sm font-medium">Drop your resume here</p><p className="text-xs text-on-background/50 mt-1">PDF or DOCX, max 2MB</p></div>
              {file ? (
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface border border-outline/20 text-sm w-full">
                  <FileText size={14} className="text-tertiary" /><span className="truncate flex-1">{file.name}</span>
                  <button onClick={()=>setFile(null)}><XCircle size={14} className="text-on-background/40 hover:text-red-500" /></button>
                </div>
              ) : (
                <label className="px-5 py-2.5 rounded-xl bg-tertiary text-white text-sm font-medium cursor-pointer hover:bg-tertiary/90 transition-colors">
                  Choose File<input type="file" accept=".pdf,.docx" className="hidden" onChange={e=>setFile(e.target.files?.[0]??null)} />
                </label>
              )}
            </div>
            <button disabled={!file} onClick={()=>setAnalyzed(true)} className="w-full mt-4 py-3 rounded-xl bg-tertiary text-white font-semibold text-sm disabled:opacity-40 hover:bg-tertiary/90 transition-colors">Analyze Resume</button>
          </div>
          <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
            <h3 className="text-sm font-semibold mb-3">What we analyze</h3>
            <div className="space-y-2.5">
              {["ATS compatibility score","Keyword optimization","Skills gap analysis","Impact statement quality","Format and readability","Action verb usage"].map(item=>(
                <div key={item} className="flex items-center gap-2.5"><CheckCircle size={13} className="text-tertiary shrink-0" /><p className="text-xs text-on-background/70">{item}</p></div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="p-5 rounded-2xl border border-outline/20 bg-surface flex items-center justify-between">
            <div>
              <p className="text-xs text-on-background/50 mb-1">Overall Score</p>
              <p className="text-4xl font-bold font-poppins text-tertiary">78<span className="text-lg">/100</span></p>
              <p className="text-xs text-on-background/50 mt-1">Good — a few improvements can push this to 90+</p>
            </div>
            <button onClick={()=>setAnalyzed(false)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-outline/30 text-sm hover:border-tertiary transition-colors"><RefreshCw size={13} />Re-analyze</button>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
              <h3 className="text-sm font-semibold mb-4">Category Scores</h3>
              <div className="space-y-3">
                {[{label:"ATS Compatibility",val:85},{label:"Keywords",val:72},{label:"Impact Statements",val:68},{label:"Format & Readability",val:90}].map(s=>(
                  <div key={s.label}>
                    <div className="flex justify-between text-xs mb-1"><span className="text-on-background/70">{s.label}</span><span className="font-semibold">{s.val}%</span></div>
                    <div className="h-1.5 rounded-full bg-outline/15"><div className={`h-full rounded-full ${s.val>=80?"bg-green-500":s.val>=65?"bg-yellow-500":"bg-red-500"}`} style={{width:`${s.val}%`}} /></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
              <h3 className="text-sm font-semibold mb-4">Suggestions</h3>
              <div className="space-y-3">
                {[
                  {type:"warning",text:"Add quantified metrics to experience bullets (e.g., reduced load time by 40%)"},
                  {type:"error",text:"Missing keywords: TypeScript, REST APIs, CI/CD"},
                  {type:"info",text:"Consider adding a technical skills section at the top"},
                  {type:"success",text:"Strong action verbs used throughout"},
                ].map((s,i)=>(
                  <div key={i} className={`flex items-start gap-2.5 p-3 rounded-xl text-xs ${s.type==="warning"?"bg-yellow-500/8 border border-yellow-500/20":s.type==="error"?"bg-red-500/8 border border-red-500/20":s.type==="info"?"bg-blue-500/8 border border-blue-500/20":"bg-green-500/8 border border-green-500/20"}`}>
                    {s.type==="success"?<CheckCircle size={13} className="text-green-500 shrink-0 mt-0.5" />:s.type==="error"?<XCircle size={13} className="text-red-500 shrink-0 mt-0.5" />:<AlertCircle size={13} className={`shrink-0 mt-0.5 ${s.type==="warning"?"text-yellow-500":"text-blue-500"}`} />}
                    <p className="text-on-background/70 leading-relaxed">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Question Bank ────────────────────────────────────────────────────
function QuestionBankPanel() {
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [savedMap, setSavedMap] = useState<Record<number,boolean>>(Object.fromEntries(questionBankData.map(q=>[q.id,q.saved])));
  const categories = ["All","JavaScript","System Design","Behavioral","Data Structures","Databases"];
  const filtered = questionBankData.filter(q=>(catFilter==="All"||q.category===catFilter)&&q.question.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="p-6 max-w-5xl">
      <div className="flex items-start justify-between mb-6">
        <div><h2 className="text-lg font-semibold mb-1">Question Bank</h2><p className="text-sm text-on-background/60">Browse, save, and practice curated interview questions.</p></div>
        <div className="text-xs text-on-background/50 px-3 py-1.5 rounded-lg border border-outline/20 bg-surface">{questionBankData.length} questions</div>
      </div>
      <div className="relative mb-4">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-background/40" />
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search questions..." className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary" />
      </div>
      <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
        {categories.map(c=>(
          <button key={c} onClick={()=>setCatFilter(c)} className={`px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap transition-colors ${catFilter===c?"bg-tertiary border-tertiary text-white":"border-outline/30 hover:border-tertiary/50"}`}>{c}</button>
        ))}
      </div>
      <div className="space-y-3">
        {filtered.map(q=>(
          <div key={q.id} className="p-4 rounded-xl border border-outline/20 bg-surface hover:border-tertiary/30 transition-colors">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-medium leading-relaxed flex-1">{q.question}</p>
              <button onClick={()=>setSavedMap(s=>({...s,[q.id]:!s[q.id]}))} className={`shrink-0 mt-0.5 transition-colors ${savedMap[q.id]?"text-yellow-500":"text-on-background/30 hover:text-yellow-500"}`}>
                <Star size={15} className={savedMap[q.id]?"fill-yellow-500":""} />
              </button>
            </div>
            <div className="flex items-center gap-2 mt-3">
              <span className="text-[10px] px-2 py-0.5 rounded-full border border-outline/20 text-on-background/50">{q.category}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${q.difficulty==="Easy"?"bg-green-500/10 text-green-600":q.difficulty==="Medium"?"bg-yellow-500/10 text-yellow-600":"bg-red-500/10 text-red-600"}`}>{q.difficulty}</span>
              <button className="ml-auto text-xs text-tertiary hover:underline flex items-center gap-1">Practice <ArrowRight size={10} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── AI Job Hunter ────────────────────────────────────────────────────
function JobHunterPanel() {
  const [query, setQuery] = useState("Frontend Engineer");
  return (
    <div className="p-6 max-w-5xl">
      <div className="mb-6"><h2 className="text-lg font-semibold mb-1">AI Job Hunter</h2><p className="text-sm text-on-background/60">Discover matched job opportunities based on your profile and skills.</p></div>
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-background/40" />
          <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Job title, skill, or keyword..." className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary" />
        </div>
        <select className="px-3 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary">
          {["All Locations","Remote","San Francisco","New York","Seattle"].map(l=><option key={l}>{l}</option>)}
        </select>
        <button className="px-5 py-2.5 rounded-xl bg-tertiary text-white text-sm font-medium hover:bg-tertiary/90 transition-colors">Search</button>
      </div>
      <div className="p-4 rounded-xl border border-tertiary/20 bg-tertiary/5 mb-5 flex items-center gap-3">
        <Cpu size={14} className="text-tertiary shrink-0" />
        <p className="text-xs text-on-background/70">AI matched <strong>{jobListings.length} jobs</strong> based on your profile, skills, and past interview performance.</p>
      </div>
      <div className="space-y-3">
        {jobListings.map(job=>(
          <div key={job.id} className="p-5 rounded-2xl border border-outline/20 bg-surface hover:border-tertiary/30 transition-colors">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-semibold">{job.title}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${job.match>=90?"bg-green-500/15 text-green-600":job.match>=80?"bg-yellow-500/15 text-yellow-600":"bg-outline/15 text-on-background/50"}`}>{job.match}% match</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-on-background/50">
                  <span className="flex items-center gap-1.5"><Briefcase size={11} />{job.company}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={11} />{job.location}</span>
                  <span className="flex items-center gap-1.5"><DollarSign size={11} />{job.salary}</span>
                  <span className="flex items-center gap-1.5"><Calendar size={11} />{job.posted}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[10px] px-2 py-1 rounded-full border border-outline/20 text-on-background/50">{job.type}</span>
                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-tertiary text-white text-xs font-medium hover:bg-tertiary/90 transition-colors">Apply <ExternalLink size={10} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Salary Calculator ────────────────────────────────────────────────
function SalaryCalculatorPanel() {
  const [role, setRole] = useState("Software Engineer");
  const [exp, setExp] = useState("3-5 years");
  const [loc, setLoc] = useState("San Francisco");
  const [calculated, setCalculated] = useState(false);
  return (
    <div className="p-6 max-w-4xl">
      <div className="mb-6"><h2 className="text-lg font-semibold mb-1">Salary Calculator</h2><p className="text-sm text-on-background/60">Get data-backed salary insights for your role and location.</p></div>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl border border-outline/20 bg-surface space-y-4">
          <h3 className="text-sm font-semibold">Your Profile</h3>
          <div><label className="text-xs font-medium text-on-background/60 block mb-1.5">Role</label><select value={role} onChange={e=>setRole(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary">{salaryRoles.map(r=><option key={r}>{r}</option>)}</select></div>
          <div><label className="text-xs font-medium text-on-background/60 block mb-1.5">Years of Experience</label><select value={exp} onChange={e=>setExp(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary">{salaryExperience.map(e=><option key={e}>{e}</option>)}</select></div>
          <div><label className="text-xs font-medium text-on-background/60 block mb-1.5">Location</label><select value={loc} onChange={e=>setLoc(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary">{salaryLocations.map(l=><option key={l}>{l}</option>)}</select></div>
          <button onClick={()=>setCalculated(true)} className="w-full py-3 rounded-xl bg-tertiary text-white text-sm font-semibold hover:bg-tertiary/90 transition-colors">Calculate Salary Range</button>
        </div>
        {calculated ? (
          <div className="space-y-4">
            <div className="p-5 rounded-2xl border border-tertiary/20 bg-tertiary/5">
              <p className="text-xs text-on-background/50 mb-1">{role} · {exp} · {loc}</p>
              <p className="text-3xl font-bold font-poppins text-tertiary mb-1">$172,000</p>
              <p className="text-xs text-on-background/50">Median base salary</p>
              <div className="mt-4 flex items-center gap-3">
                <div className="flex-1 text-center p-3 rounded-xl bg-surface border border-outline/15"><p className="text-xs text-on-background/50">Low</p><p className="text-sm font-bold mt-0.5">$145,000</p></div>
                <div className="flex-1 text-center p-3 rounded-xl bg-surface border border-outline/15"><p className="text-xs text-on-background/50">High</p><p className="text-sm font-bold mt-0.5">$210,000</p></div>
              </div>
            </div>
            <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
              <h3 className="text-sm font-semibold mb-3">Total Compensation</h3>
              <div className="space-y-2.5">
                {[{label:"Equity (RSU)",value:"$20k-$80k"},{label:"Annual Bonus",value:"$10k-$25k"},{label:"Signing Bonus",value:"$5k-$30k"}].map(item=>(
                  <div key={item.label} className="flex justify-between text-xs"><span className="text-on-background/60">{item.label}</span><span className="font-semibold">{item.value}</span></div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-5 rounded-2xl border border-outline/20 bg-surface flex flex-col items-center justify-center text-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-tertiary/10 flex items-center justify-center"><Calculator size={22} className="text-tertiary" /></div>
            <p className="text-sm font-medium">Fill in your profile to see salary insights</p>
            <p className="text-xs text-on-background/50">Based on real market data from 50,000+ engineers</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── AI Career Coach ──────────────────────────────────────────────────
function CareerCoachPanel() {
  const resources = [
    {title:"How to negotiate salary",icon:DollarSign,time:"5 min read"},
    {title:"Building your personal brand",icon:Globe,time:"8 min read"},
    {title:"Crafting a standout LinkedIn profile",icon:Layers,time:"6 min read"},
    {title:"Navigating career pivots",icon:RefreshCw,time:"10 min read"},
    {title:"Technical interview preparation strategy",icon:Code2,time:"12 min read"},
    {title:"Remote work best practices",icon:Briefcase,time:"4 min read"},
  ];
  return (
    <div className="p-6 max-w-5xl">
      <div className="mb-6"><h2 className="text-lg font-semibold mb-1">AI Career Coach</h2><p className="text-sm text-on-background/60">Personalized guidance to accelerate your career growth.</p></div>
      <div className="grid md:grid-cols-3 gap-5 mb-8">
        {[{label:"Sessions Completed",value:"14",icon:CheckCircle},{label:"Goals Set",value:"3",icon:Target},{label:"Resources Read",value:"22",icon:BookMarked}].map(s=>(
          <div key={s.label} className="p-4 rounded-2xl border border-outline/20 bg-surface flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center text-tertiary"><s.icon size={16} /></div>
            <div><p className="text-xl font-bold font-poppins">{s.value}</p><p className="text-xs text-on-background/50">{s.label}</p></div>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-sm font-semibold mb-4">Career Resources</h3>
          <div className="space-y-3">
            {resources.map(t=>(
              <div key={t.title} className="flex items-center gap-3 p-4 rounded-xl border border-outline/20 bg-surface hover:border-tertiary/30 transition-colors cursor-pointer">
                <div className="w-8 h-8 rounded-lg bg-tertiary/10 flex items-center justify-center text-tertiary shrink-0"><t.icon size={14} /></div>
                <div className="flex-1"><p className="text-sm font-medium">{t.title}</p><p className="text-xs text-on-background/40">{t.time}</p></div>
                <ArrowRight size={13} className="text-on-background/30" />
              </div>
            ))}
          </div>
        </div>
        <div className="space-y-4">
          <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
            <h3 className="text-sm font-semibold mb-4">Current Goals</h3>
            <div className="space-y-3">
              {[
                {goal:"Land a senior role at a top-10 tech company",progress:60,due:"Q2 2026"},
                {goal:"Reach 90+ average interview score",progress:83,due:"Apr 2026"},
                {goal:"Complete all System Design modules",progress:45,due:"May 2026"},
              ].map(g=>(
                <div key={g.goal} className="space-y-1.5">
                  <div className="flex justify-between text-xs"><span className="text-on-background/70 leading-tight">{g.goal}</span><span className="text-on-background/40 shrink-0 ml-2">{g.due}</span></div>
                  <div className="h-1.5 rounded-full bg-outline/15"><div className="h-full rounded-full bg-tertiary" style={{width:`${g.progress}%`}} /></div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-2.5 rounded-xl border border-outline/30 text-xs font-medium hover:border-tertiary transition-colors flex items-center justify-center gap-2"><Plus size={13} />Add Goal</button>
          </div>
          <div className="p-5 rounded-2xl border border-tertiary/20 bg-tertiary/5">
            <h3 className="text-sm font-semibold mb-2">Start a Coaching Session</h3>
            <p className="text-xs text-on-background/60 mb-4 leading-relaxed">Have a live AI coaching conversation tailored to your current stage and goals.</p>
            <button className="w-full py-2.5 rounded-xl bg-tertiary text-white text-xs font-semibold hover:bg-tertiary/90 transition-colors">Start Session</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── AI Chat ──────────────────────────────────────────────────────────
function AIChatPanel() {
  const [messages, setMessages] = useState([{id:1,role:"assistant",content:"Hello! I am your AI Career Coach. I can help you with interview strategies, career planning, resume tips, or any career-related questions. What would you like to work on today?"}]);
  const [input, setInput] = useState("");
  const send = () => {
    if (!input.trim()) return;
    const user = {id:messages.length+1,role:"user",content:input};
    const ai = {id:messages.length+2,role:"assistant",content:"That is a great question. Let me help you think through this strategically. Based on your interview history and profile, here is my recommendation based on best practices..."};
    setMessages(prev=>[...prev,user,ai]);
    setInput("");
  };
  return (
    <div className="flex flex-col" style={{height:"calc(100vh - 60px)"}}>
      <div className="p-6 border-b border-outline/20 shrink-0">
        <h2 className="text-base font-semibold">AI Chat</h2>
        <p className="text-xs text-on-background/50 mt-0.5">Ask anything about careers, interviews, or job searching.</p>
      </div>
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map(msg=>(
          <div key={msg.id} className={`flex gap-3 ${msg.role==="user"?"flex-row-reverse":""}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${msg.role==="user"?"bg-tertiary/20 text-tertiary":"bg-surface border border-outline/30 text-on-background/60"}`}>
              {msg.role==="user"?"AJ":<Brain size={13} />}
            </div>
            <div className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role==="user"?"bg-tertiary text-white rounded-tr-sm":"bg-surface border border-outline/20 rounded-tl-sm"}`}>{msg.content}</div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t border-outline/20 shrink-0">
        <div className="flex items-center gap-3">
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask anything..." className="flex-1 px-4 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary" />
          <button onClick={send} className="w-10 h-10 rounded-xl bg-tertiary text-white flex items-center justify-center hover:bg-tertiary/90 transition-colors"><Send size={15} /></button>
        </div>
        <div className="flex gap-2 mt-3 overflow-x-auto">
          {["How to answer STAR questions?","Negotiate salary tips","System design basics"].map(s=>(
            <button key={s} onClick={()=>setInput(s)} className="text-[10px] px-2.5 py-1 rounded-full border border-outline/20 hover:border-tertiary transition-colors text-on-background/50 whitespace-nowrap">{s}</button>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Profile ──────────────────────────────────────────────────────────
function ProfilePanel() {
  const [editing, setEditing] = useState(false);
  return (
    <div className="p-6 max-w-3xl">
      <div className="flex items-start justify-between mb-6">
        <div><h2 className="text-lg font-semibold mb-1">Profile</h2><p className="text-sm text-on-background/60">Manage your personal information and career preferences.</p></div>
        <button onClick={()=>setEditing(!editing)} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-outline/30 text-sm hover:border-tertiary transition-colors"><PenLine size={13} />{editing?"Save Changes":"Edit Profile"}</button>
      </div>
      <div className="space-y-5">
        <div className="p-5 rounded-2xl border border-outline/20 bg-surface flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-tertiary/20 border-2 border-tertiary/30 flex items-center justify-center text-tertiary text-xl font-bold">AJ</div>
          <div>
            <p className="font-semibold">Alex Johnson</p>
            <p className="text-xs text-on-background/50 mt-0.5">Pro Plan · Member since Jan 2026</p>
            {editing&&<button className="mt-2 text-xs text-tertiary hover:underline flex items-center gap-1"><Upload size={11} />Upload photo</button>}
          </div>
        </div>
        <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
          <h3 className="text-sm font-semibold mb-4">Personal Information</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[{label:"Full Name",value:"Alex Johnson",icon:User},{label:"Email",value:"alex@example.com",icon:Mail},{label:"Phone",value:"+1 (415) 000-0000",icon:Phone},{label:"Location",value:"San Francisco, CA",icon:MapPin}].map(field=>(
              <div key={field.label}>
                <label className="text-xs font-medium text-on-background/50 block mb-1.5">{field.label}</label>
                <div className="relative">
                  <field.icon size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-background/40" />
                  <input defaultValue={field.value} disabled={!editing} className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary disabled:opacity-60 disabled:cursor-not-allowed" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
          <h3 className="text-sm font-semibold mb-4">Career Preferences</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[{label:"Current Role",value:"Frontend Developer"},{label:"Target Role",value:"Senior Frontend Engineer"},{label:"Experience Level",value:"3-5 years"},{label:"Target Company Type",value:"Top-tier Tech"}].map(field=>(
              <div key={field.label}>
                <label className="text-xs font-medium text-on-background/50 block mb-1.5">{field.label}</label>
                <input defaultValue={field.value} disabled={!editing} className="w-full px-3 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary disabled:opacity-60 disabled:cursor-not-allowed" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Settings ─────────────────────────────────────────────────────────
function SettingsPanel() {
  const [notifs, setNotifs] = useState(true);
  const [digest, setDigest] = useState(false);
  const [showPass, setShowPass] = useState(false);
  return (
    <div className="p-6 max-w-3xl">
      <div className="mb-6"><h2 className="text-lg font-semibold mb-1">Settings</h2><p className="text-sm text-on-background/60">Manage your account settings and preferences.</p></div>
      <div className="space-y-5">
        <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2"><Bell size={14} className="text-tertiary" />Notifications</h3>
          <div className="space-y-3">
            {[{label:"Push Notifications",desc:"In-app alerts for streak reminders and results",state:notifs,set:setNotifs},{label:"Weekly Email Digest",desc:"Summary of your weekly performance",state:digest,set:setDigest}].map(item=>(
              <div key={item.label} className="flex items-center justify-between py-2">
                <div><p className="text-sm font-medium">{item.label}</p><p className="text-xs text-on-background/50 mt-0.5">{item.desc}</p></div>
                <button onClick={()=>item.set(!item.state)} className="relative w-10 h-5 rounded-full transition-colors" style={{background:item.state?"var(--color-tertiary)":"var(--color-outline-variant)"}}>
                  <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${item.state?"translate-x-5":"translate-x-0.5"}`} />
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2"><Lock size={14} className="text-tertiary" />Security</h3>
          <div className="space-y-4">
            <div>
              <label className="text-xs font-medium text-on-background/50 block mb-1.5">Current Password</label>
              <div className="relative">
                <input type={showPass?"text":"password"} placeholder="Current password" className="w-full px-3 py-2.5 pr-10 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary" />
                <button onClick={()=>setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-on-background/40">{showPass?<EyeOff size={14} />:<Eye size={14} />}</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className="text-xs font-medium text-on-background/50 block mb-1.5">New Password</label><input type="password" placeholder="New password" className="w-full px-3 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary" /></div>
              <div><label className="text-xs font-medium text-on-background/50 block mb-1.5">Confirm Password</label><input type="password" placeholder="Confirm password" className="w-full px-3 py-2.5 rounded-xl border border-outline/30 bg-background text-sm focus:outline-none focus:border-tertiary" /></div>
            </div>
            <button className="px-5 py-2.5 rounded-xl bg-tertiary text-white text-sm font-medium hover:bg-tertiary/90 transition-colors">Update Password</button>
          </div>
        </div>
        <div className="p-5 rounded-2xl border border-outline/20 bg-surface">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2"><Star size={14} className="text-tertiary" />Subscription</h3>
          <div className="flex items-center justify-between p-4 rounded-xl bg-tertiary/5 border border-tertiary/20 mb-4">
            <div><p className="text-sm font-semibold">Pro Plan</p><p className="text-xs text-on-background/50 mt-0.5">Renews on April 13, 2026 · $19/month</p></div>
            <span className="text-[10px] px-2.5 py-1 rounded-full bg-tertiary/15 text-tertiary font-semibold">Active</span>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 rounded-xl border border-outline/30 text-sm hover:border-tertiary transition-colors">Manage Billing</button>
            <button className="px-4 py-2 rounded-xl border border-red-500/30 text-red-500 text-sm hover:bg-red-500/5 transition-colors">Cancel Plan</button>
          </div>
        </div>
        <div className="p-5 rounded-2xl border border-red-500/20 bg-red-500/5">
          <h3 className="text-sm font-semibold mb-3 text-red-500">Danger Zone</h3>
          <p className="text-xs text-on-background/60 mb-4">Deleting your account is permanent and cannot be undone. All data, sessions, and scores will be lost.</p>
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-500/40 text-red-500 text-sm hover:bg-red-500/10 transition-colors"><Trash2 size={13} />Delete Account</button>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState<Section>("dashboard");
  const [tipIndex] = useState(Math.floor(Math.random() * tips.length));

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard": return <DashboardHome tipIndex={tipIndex} />;
      case "mock": return <MockInterviewPanel />;
      case "prep": return <PrepHubPanel />;
      case "history": return <InterviewHistoryPanel />;
      case "resume": return <ResumeAnalyzerPanel />;
      case "question-bank": return <QuestionBankPanel />;
      case "job-hunter": return <JobHunterPanel />;
      case "salary": return <SalaryCalculatorPanel />;
      case "coach": return <CareerCoachPanel />;
      case "chat": return <AIChatPanel />;
      case "profile": return <ProfilePanel />;
      case "settings": return <SettingsPanel />;
      default: return null;
    }
  };

  return (
    <div className="flex w-full h-screen overflow-hidden bg-background text-on-background">
      {/* Sidebar */}
      <aside className={`${collapsed?"w-[64px]":"w-[240px]"} h-full border-r border-outline/15 flex flex-col transition-[width] duration-300 shrink-0 bg-surface/40`}>
        <div className="flex items-center justify-between h-[60px] px-3 border-b border-outline/15">
          {!collapsed && (
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-tertiary flex items-center justify-center"><Mic size={13} className="text-white" /></div>
              <span className="font-poppins font-bold text-[15px] tracking-tight">AirInt</span>
            </Link>
          )}
          <button onClick={()=>setCollapsed(p=>!p)} className="w-7 h-7 rounded-lg border border-outline/25 flex items-center justify-center hover:border-tertiary transition-colors ml-auto">
            {collapsed?<ChevronRight size={13} />:<ChevronLeft size={13} />}
          </button>
        </div>
        <div className="flex-1 overflow-y-auto py-3 px-2">
          {sidebarSections.map(section=>(
            <div key={section.label} className="mb-5">
              {!collapsed&&<p className="text-[10px] uppercase font-semibold text-on-background/30 px-2.5 mb-1.5 tracking-widest">{section.label}</p>}
              <div className="space-y-0.5">
                {section.items.map(({id,title,icon:Icon})=>(
                  <button key={id} onClick={()=>setActiveTab(id)} title={collapsed?title:undefined}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-[13px] transition-all duration-150 group relative ${activeTab===id?"bg-tertiary text-white font-medium shadow-sm":"hover:bg-surface text-on-background/65 hover:text-on-background"}`}>
                    <Icon size={15} strokeWidth={1.75} className="shrink-0" />
                    {!collapsed&&<span>{title}</span>}
                    {collapsed&&<span className="absolute left-full ml-2 bg-surface border border-outline/30 text-on-background text-xs px-2.5 py-1.5 rounded-lg hidden group-hover:block whitespace-nowrap shadow-lg z-50">{title}</span>}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="p-2.5 border-t border-outline/15">
          <div className="flex items-center gap-2.5 p-2 rounded-xl hover:bg-surface transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-tertiary/20 border border-tertiary/30 flex items-center justify-center text-tertiary text-[11px] font-bold shrink-0">AJ</div>
            {!collapsed&&(<><div className="min-w-0 flex-1"><p className="text-[13px] font-medium truncate">Alex Johnson</p><p className="text-[11px] text-on-background/40 truncate">Pro Plan</p></div><LogOut size={13} className="text-on-background/30 group-hover:text-on-background/60 transition-colors shrink-0" /></>)}
          </div>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-y-auto">
        <div className="sticky top-0 z-20 flex items-center justify-between h-[60px] px-6 border-b border-outline/15 bg-background/90 backdrop-blur-md">
          <div className="text-[15px] font-semibold">{pageTitles[activeTab]}</div>
          <div className="flex items-center gap-2.5">
            <button className="w-8 h-8 rounded-xl border border-outline/25 flex items-center justify-center hover:border-tertiary transition-colors relative">
              <Bell size={14} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-tertiary" />
            </button>
            <ThemeSwitcher />
            <Link href="/interview/setup">
              <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-tertiary text-white text-[13px] font-medium hover:bg-tertiary/90 transition-colors">
                <Mic size={13} />Start Interview
              </button>
            </Link>
          </div>
        </div>
        {renderContent()}
      </main>
    </div>
  );
}
