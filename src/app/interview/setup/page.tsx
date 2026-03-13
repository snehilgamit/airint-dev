"use client";
import Link from "next/link";
import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import {
  Mic, Camera, Settings2, ChevronRight, AlertCircle,
  CheckCircle, Clock, Target, BrainCircuit, MessageSquare
} from "lucide-react";
import { Header } from "@/components/Header/Header";

const roles = [
  { id: "frontend", label: "Frontend Engineer", icon: "⚡" },
  { id: "backend", label: "Backend Engineer", icon: "🖥️" },
  { id: "fullstack", label: "Full Stack Developer", icon: "🔗" },
  { id: "data", label: "Data Scientist", icon: "📊" },
  { id: "ml", label: "ML Engineer", icon: "🤖" },
  { id: "pm", label: "Product Manager", icon: "🎯" },
  { id: "design", label: "UX/UI Designer", icon: "🎨" },
  { id: "devops", label: "DevOps / SRE", icon: "⚙️" },
];

const focusAreas = [
  { id: "technical", label: "Technical / Coding" },
  { id: "behavioral", label: "Behavioral / STAR" },
  { id: "system", label: "System Design" },
  { id: "mixed", label: "Mixed (Recommended)" },
];

const difficulties = [
  { id: "junior", label: "Junior", desc: "0–2 years experience" },
  { id: "mid", label: "Mid-Level", desc: "2–5 years" },
  { id: "senior", label: "Senior", desc: "5+ years" },
];

const durations = [
  { id: "10", label: "10 min", icon: <Clock size={14} /> },
  { id: "20", label: "20 min", icon: <Clock size={14} /> },
  { id: "30", label: "30 min", icon: <Clock size={14} /> },
  { id: "45", label: "45 min", icon: <Clock size={14} /> },
];

export default function InterviewSetupPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState({
    role: searchParams.get("track") || "",
    focus: "mixed",
    difficulty: "mid",
    duration: "20",
    micOk: false,
    cameraOk: false,
    resumeMode: false,
  });

  const update = (key: string, val: string | boolean) =>
    setConfig((p) => ({ ...p, [key]: val }));

  const checkMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      update("micOk", true);
    } catch {
      alert("Microphone access denied. Please allow microphone access in your browser settings.");
    }
  };

  const checkCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach((t) => t.stop());
      update("cameraOk", true);
    } catch {
      update("cameraOk", false);
    }
  };

  const startInterview = () => {
    const id = `${config.role || "general"}-${Date.now()}`;
    router.push(`/interview/${id}`);
  };

  return (
    <main className="min-h-screen bg-background text-on-background font-inter">
      <Header />

      <div className="max-w-3xl mx-auto px-6 py-10">
        {/* Progress steps */}
        <div className="flex items-center gap-2 mb-10">
          {["Configure", "Permissions", "Ready"].map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`flex items-center gap-2 text-sm font-medium ${step > i + 1 ? "text-tertiary" : step === i + 1 ? "text-on-background" : "text-on-background/30"}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border
                  ${step > i + 1 ? "bg-tertiary border-tertiary text-white" : step === i + 1 ? "border-tertiary text-tertiary" : "border-outline/30"}`}>
                  {step > i + 1 ? <CheckCircle size={12} /> : i + 1}
                </div>
                {s}
              </div>
              {i < 2 && <div className={`h-px w-8 ${step > i + 1 ? "bg-tertiary" : "bg-outline/30"}`} />}
            </div>
          ))}
        </div>

        {/* ── Step 1: Configure ── */}
        {step === 1 && (
          <div className="space-y-8 fade-up">
            <div>
              <h1 className="text-2xl font-bold mb-1">Configure your interview</h1>
              <p className="text-sm text-on-background/60">Tailor the session to match your target role and preparation needs.</p>
            </div>

            {/* Role */}
            <div>
              <label className="block text-sm font-semibold mb-3">Target Role</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {roles.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => update("role", r.id)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      config.role === r.id ? "border-tertiary bg-tertiary/10 text-tertiary" : "border-outline/30 hover:border-tertiary/50"
                    }`}
                  >
                    <div className="text-xl mb-1">{r.icon}</div>
                    <div className="text-xs font-medium leading-tight">{r.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Focus area */}
            <div>
              <label className="block text-sm font-semibold mb-3">Interview Focus</label>
              <div className="grid grid-cols-2 gap-2.5">
                {focusAreas.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => update("focus", f.id)}
                    className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                      config.focus === f.id ? "border-tertiary bg-tertiary/10 text-tertiary" : "border-outline/30 hover:border-tertiary/50"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label className="block text-sm font-semibold mb-3">Difficulty Level</label>
              <div className="grid grid-cols-3 gap-2.5">
                {difficulties.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => update("difficulty", d.id)}
                    className={`p-4 rounded-xl border text-sm transition-all ${
                      config.difficulty === d.id ? "border-tertiary bg-tertiary/10" : "border-outline/30 hover:border-tertiary/50"
                    }`}
                  >
                    <div className={`font-semibold mb-1 ${config.difficulty === d.id ? "text-tertiary" : ""}`}>{d.label}</div>
                    <div className="text-xs text-on-background/50">{d.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-sm font-semibold mb-3">Session Duration</label>
              <div className="flex gap-2.5">
                {durations.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => update("duration", d.id)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                      config.duration === d.id ? "border-tertiary bg-tertiary/10 text-tertiary" : "border-outline/30 hover:border-tertiary/50"
                    }`}
                  >
                    {d.icon}{d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Resume toggle */}
            <div className="flex items-center justify-between p-4 rounded-xl border border-outline/20 bg-surface">
              <div>
                <p className="text-sm font-medium">Resume-Aware Questions</p>
                <p className="text-xs text-on-background/50 mt-0.5">AI will tailor questions to your uploaded resume</p>
              </div>
              <button
                onClick={() => update("resumeMode", !config.resumeMode)}
                className={`w-10 h-5.5 rounded-full transition-colors relative ${config.resumeMode ? "bg-tertiary" : "bg-outline/30"}`}
              >
                <div className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform ${config.resumeMode ? "translate-x-5" : "translate-x-0.5"}`} />
              </button>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!config.role}
              className="w-full py-3.5 rounded-xl bg-tertiary text-white font-semibold flex items-center justify-center gap-2 hover:bg-tertiary/90 disabled:opacity-50 transition-colors"
            >
              Continue to Permissions <ChevronRight size={16} />
            </button>
          </div>
        )}

        {/* ── Step 2: Permissions ── */}
        {step === 2 && (
          <div className="space-y-8 fade-up">
            <div>
              <h1 className="text-2xl font-bold mb-1">Check permissions</h1>
              <p className="text-sm text-on-background/60">We need microphone access to conduct the interview. Camera is optional.</p>
            </div>

            <div className="space-y-4">
              {/* Mic */}
              <div className={`p-5 rounded-2xl border flex items-center justify-between ${config.micOk ? "border-green-500/40 bg-green-500/5" : "border-outline/30 bg-surface"}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${config.micOk ? "bg-green-500/15 text-green-500" : "bg-tertiary/15 text-tertiary"}`}>
                    <Mic size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Microphone</p>
                    <p className="text-xs text-on-background/50">Required for voice interviews</p>
                  </div>
                </div>
                {config.micOk ? (
                  <div className="flex items-center gap-2 text-green-500 text-sm font-medium">
                    <CheckCircle size={16} /> Granted
                  </div>
                ) : (
                  <button onClick={checkMic} className="px-4 py-2 rounded-xl bg-tertiary text-white text-sm font-medium hover:bg-tertiary/90 transition-colors">
                    Allow Access
                  </button>
                )}
              </div>

              {/* Camera */}
              <div className={`p-5 rounded-2xl border flex items-center justify-between ${config.cameraOk ? "border-green-500/40 bg-green-500/5" : "border-outline/30 bg-surface"}`}>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${config.cameraOk ? "bg-green-500/15 text-green-500" : "bg-outline/15 text-on-background/40"}`}>
                    <Camera size={22} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Camera <span className="text-xs font-normal text-on-background/40">(optional)</span></p>
                    <p className="text-xs text-on-background/50">Enhances the interview experience</p>
                  </div>
                </div>
                {config.cameraOk ? (
                  <div className="flex items-center gap-2 text-green-500 text-sm font-medium">
                    <CheckCircle size={16} /> Granted
                  </div>
                ) : (
                  <button onClick={checkCamera} className="px-4 py-2 rounded-xl border border-outline/40 text-sm font-medium hover:border-tertiary transition-colors">
                    Allow Access
                  </button>
                )}
              </div>
            </div>

            {/* Summary */}
            <div className="p-5 rounded-2xl border border-outline/20 bg-surface space-y-3">
              <h3 className="text-sm font-semibold flex items-center gap-2"><Settings2 size={14} className="text-tertiary" /> Interview Summary</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex gap-2"><span className="text-on-background/50">Role:</span><span className="font-medium capitalize">{config.role || "—"}</span></div>
                <div className="flex gap-2"><span className="text-on-background/50">Focus:</span><span className="font-medium capitalize">{config.focus}</span></div>
                <div className="flex gap-2"><span className="text-on-background/50">Level:</span><span className="font-medium capitalize">{config.difficulty}</span></div>
                <div className="flex gap-2"><span className="text-on-background/50">Duration:</span><span className="font-medium">{config.duration} min</span></div>
              </div>
            </div>

            {!config.micOk && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-600 text-xs">
                <AlertCircle size={14} /> Microphone access is required to start the interview.
              </div>
            )}

            <div className="flex gap-3">
              <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-outline/40 text-sm font-medium hover:border-tertiary transition-colors">
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!config.micOk}
                className="flex-1 py-3 rounded-xl bg-tertiary text-white text-sm font-semibold hover:bg-tertiary/90 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
              >
                Continue <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Ready ── */}
        {step === 3 && (
          <div className="space-y-8 fade-up text-center">
            <div>
              <div className="w-24 h-24 rounded-3xl bg-tertiary/15 border-2 border-tertiary/30 flex items-center justify-center mx-auto mb-6 pulse-ring">
                <BrainCircuit size={44} className="text-tertiary" />
              </div>
              <h1 className="text-2xl font-bold mb-2">You&apos;re all set!</h1>
              <p className="text-sm text-on-background/60 max-w-sm mx-auto">
                Your AI interviewer is ready. Speak clearly and take your time — treat it like the real thing.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm max-w-sm mx-auto">
              {[
                { icon: <Target size={14} />, l: "Role", v: config.role },
                { icon: <Clock size={14} />, l: "Duration", v: `${config.duration} min` },
                { icon: <Settings2 size={14} />, l: "Level", v: config.difficulty },
                { icon: <MessageSquare size={14} />, l: "Focus", v: config.focus },
              ].map((s) => (
                <div key={s.l} className="p-3 rounded-xl border border-outline/20 bg-surface text-left">
                  <div className="flex items-center gap-1.5 text-tertiary mb-1">{s.icon}<span className="text-xs text-on-background/40">{s.l}</span></div>
                  <div className="font-semibold capitalize text-sm">{s.v}</div>
                </div>
              ))}
            </div>

            <div className="space-y-3 max-w-sm mx-auto text-left text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-on-background/40">Quick Tips</p>
              {["Find a quiet place with good lighting", "Speak at a comfortable, natural pace", "It&apos;s okay to pause before answering"].map((t) => (
                <div key={t} className="flex items-center gap-2 text-on-background/70">
                  <CheckCircle size={14} className="text-tertiary shrink-0" />
                  {t}
                </div>
              ))}
            </div>

            <div className="flex gap-3 max-w-sm mx-auto">
              <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-xl border border-outline/40 text-sm font-medium hover:border-tertiary transition-colors">
                Back
              </button>
              <button
                onClick={startInterview}
                className="flex-1 py-3 rounded-xl bg-tertiary text-white text-sm font-semibold hover:bg-tertiary/90 transition-colors flex items-center justify-center gap-2"
              >
                <Mic size={16} /> Start Interview
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
