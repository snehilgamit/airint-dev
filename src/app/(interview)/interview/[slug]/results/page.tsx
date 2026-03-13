"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft, Mic, BarChart2, Clock, MessageSquare,
  CheckCircle, AlertTriangle, TrendingUp, Award,
  Download, RefreshCw, ChevronRight, Star, Target,
  Lightbulb, ThumbsUp, Volume2
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Mock result data ────────────────────────────────────────────────
const mockResult = {
  role: "Frontend Engineer",
  date: "March 13, 2026",
  duration: "24 min",
  overallScore: 82,
  scores: [
    { label: "Communication", score: 88, max: 100 },
    { label: "Technical Accuracy", score: 79, max: 100 },
    { label: "Problem Solving", score: 84, max: 100 },
    { label: "Confidence", score: 80, max: 100 },
    { label: "Clarity", score: 86, max: 100 },
  ],
  strengths: [
    "Excellent use of specific examples when answering behavioral questions",
    "Clear explanation of React hooks lifecycle with accurate detail",
    "Good pacing — neither too fast nor too slow throughout",
  ],
  improvements: [
    "Consider structuring answers with STAR method more consistently",
    "Expand on edge cases when discussing system design decisions",
    "Avoid filler words like 'um' and 'you know' — occurred ~12 times",
  ],
  transcript: [
    { role: "AI", text: "Tell me about a challenging project you've worked on and what made it difficult." },
    { role: "User", text: "Sure. Last year I led a migration from a legacy React class component codebase to a fully functional hooks-based architecture. The team had about 200+ components and the tricky part was doing it incrementally without breaking production." },
    { role: "AI", text: "How did you manage the incremental migration without introducing bugs?" },
    { role: "User", text: "We used a feature flag system to toggle between old and new components. We also wrote extensive integration tests before touching any component, so we had confidence each migration step was safe." },
    { role: "AI", text: "That's a solid approach. Can you walk me through a specific React hook pattern you introduced during that migration?" },
    { role: "User", text: "Yes — we built a custom useDataFetch hook that wrapped our API calls with built-in loading, error, and data states. It replaced a lot of repetitive setState logic in our class components and made the code much cleaner." },
  ],
  nextTopics: ["Advanced System Design", "JavaScript Runtime & Event Loop", "React Performance Optimization"],
};

function ScoreRing({ score, size = 80 }: { score: number; size?: number }) {
  const r = (size / 2) - 6;
  const circ = 2 * Math.PI * r;
  const [offset, setOffset] = useState(circ);

  useEffect(() => {
    const t = setTimeout(() => setOffset(circ - (circ * score) / 100), 300);
    return () => clearTimeout(t);
  }, [circ, score]);

  const color = score >= 85 ? "#22c55e" : score >= 70 ? "#eab308" : "#ef4444";

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="currentColor" className="text-outline/20" strokeWidth="6" />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={color} strokeWidth="6"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1.4s ease" }}
      />
    </svg>
  );
}

export default function ResultsPage() {
  const { slug: id } = useParams<{ slug: string }>();
  const [activeTab, setActiveTab] = useState<"overview" | "transcript">("overview");

  return (
    <main className="min-h-screen bg-background text-on-background font-inter">
      {/* Top bar */}
      <div className="sticky top-0 z-20 flex items-center justify-between h-14 px-6 border-b border-outline/20 bg-background/90 backdrop-blur">
        <Link href="/dashboard" className="flex items-center gap-2 text-sm text-on-background/60 hover:text-on-background transition-colors">
          <ArrowLeft size={16} />
          Back to Dashboard
        </Link>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-outline/30 text-sm hover:border-tertiary transition-colors">
            <Download size={14} /> Export PDF
          </button>
          <Link href="/interview/setup">
            <button className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-tertiary text-white text-sm font-medium hover:bg-tertiary/90 transition-colors">
              <RefreshCw size={14} /> Retry Interview
            </button>
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-on-background/50 mb-2">
              <Mic size={12} className="text-tertiary" />
              {mockResult.role}
              <span>·</span>
              <Clock size={12} />
              {mockResult.duration}
              <span>·</span>
              {mockResult.date}
            </div>
            <h1 className="text-2xl font-bold">Interview Results</h1>
          </div>
          <div className="relative">
            <ScoreRing score={mockResult.overallScore} size={90} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-xl font-bold">{mockResult.overallScore}</div>
                <div className="text-[9px] text-on-background/40">/ 100</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex gap-1 p-1 rounded-xl bg-surface border border-outline/20 w-fit mb-8">
          {(["overview", "transcript"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                activeTab === t ? "bg-tertiary text-white shadow-sm" : "text-on-background/60 hover:text-on-background"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <div className="space-y-6 fade-up">
            {/* Score breakdown */}
            <div className="p-6 rounded-2xl border border-outline/20 bg-surface">
              <h2 className="text-sm font-semibold mb-5 flex items-center gap-2">
                <BarChart2 size={14} className="text-tertiary" />
                Score Breakdown
              </h2>
              <div className="space-y-4">
                {mockResult.scores.map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-on-background/70">{s.label}</span>
                      <span className={`font-semibold ${s.score >= 85 ? "text-green-500" : s.score >= 70 ? "text-yellow-500" : "text-red-500"}`}>
                        {s.score}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-outline/20">
                      <div
                        className={`h-full rounded-full transition-all duration-1000 ${s.score >= 85 ? "bg-green-500" : s.score >= 70 ? "bg-yellow-500" : "bg-red-500"}`}
                        style={{ width: `${s.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Strengths */}
              <div className="p-6 rounded-2xl border border-green-500/20 bg-green-500/5">
                <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <ThumbsUp size={14} className="text-green-500" />
                  Strengths
                </h2>
                <div className="space-y-3">
                  {mockResult.strengths.map((s, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <CheckCircle size={14} className="text-green-500 shrink-0 mt-0.5" />
                      <p className="text-sm text-on-background/80">{s}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Improvements */}
              <div className="p-6 rounded-2xl border border-yellow-500/20 bg-yellow-500/5">
                <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp size={14} className="text-yellow-500" />
                  Areas to Improve
                </h2>
                <div className="space-y-3">
                  {mockResult.improvements.map((s, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <AlertTriangle size={14} className="text-yellow-500 shrink-0 mt-0.5" />
                      <p className="text-sm text-on-background/80">{s}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Next topics */}
            <div className="p-6 rounded-2xl border border-outline/20 bg-surface">
              <h2 className="text-sm font-semibold mb-4 flex items-center gap-2">
                <Lightbulb size={14} className="text-tertiary" />
                Recommended Next Topics
              </h2>
              <div className="flex flex-wrap gap-2">
                {mockResult.nextTopics.map((t) => (
                  <Link key={t} href={`/interview/setup?topic=${encodeURIComponent(t)}`}>
                    <span className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-tertiary/30 bg-tertiary/8 text-tertiary text-sm hover:bg-tertiary/15 transition-colors cursor-pointer">
                      {t} <ChevronRight size={12} />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Performance badge */}
            <div className="p-6 rounded-2xl border border-outline/20 bg-surface flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-tertiary/15 flex items-center justify-center">
                  <Award size={28} className="text-tertiary" />
                </div>
                <div>
                  <p className="font-semibold">
                    {mockResult.overallScore >= 85 ? "Outstanding Performance" :
                     mockResult.overallScore >= 70 ? "Good Performance" : "Keep Practicing"}
                  </p>
                  <p className="text-sm text-on-background/60 mt-0.5">
                    {mockResult.overallScore >= 85
                      ? "You're ready for real interviews at top-tier companies."
                      : "You're on the right track. A few more sessions and you'll be ready."}
                  </p>
                </div>
              </div>
              <Link href="/interview/setup">
                <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-tertiary text-white text-sm font-semibold hover:bg-tertiary/90 transition-colors whitespace-nowrap">
                  Practice Again <ChevronRight size={14} />
                </button>
              </Link>
            </div>
          </div>
        )}

        {activeTab === "transcript" && (
          <div className="space-y-3 fade-up">
            <p className="text-sm text-on-background/50 mb-6">Full transcript of your interview session.</p>
            {mockResult.transcript.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 ${msg.role === "User" ? "flex-row-reverse" : ""}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                  msg.role === "AI" ? "bg-tertiary/20 text-tertiary border border-tertiary/30" : "bg-surface border border-outline/30 text-on-background/60"
                }`}>
                  {msg.role === "AI" ? <Mic size={14} /> : "You"}
                </div>
                <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === "AI" ? "bg-tertiary/8 border border-tertiary/15 text-on-background/90 rounded-tl-none" : "bg-surface border border-outline/20 text-on-background/80 rounded-tr-none"
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
