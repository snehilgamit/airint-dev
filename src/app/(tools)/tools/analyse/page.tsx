// src/app/(tools)/tools/resume/analyze/page.tsx
"use client";
import { useEffect, useRef, useState } from "react";
import { Header } from "@/components/Header/Header";

type Msg = { id: string; role: "user" | "assistant"; content: string };

export default function AnalyzePage() {
  const [messages, setMessages] = useState<Msg[]>([
    { id: "1", role: "assistant", content: "I scanned your resume. Ask for improvements or type “improve summary”." },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isThinking]);

  const send = () => {
    if (!input.trim()) return;
    const user: Msg = { id: crypto.randomUUID(), role: "user", content: input.trim() };
    setMessages((m) => [...m, user]);
    setInput("");
    setIsThinking(true);
    // Fake AI
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "Tip: Turn tasks into results with numbers. e.g. “Reduced onboarding time by 42% by automating document parsing.”",
        },
      ]);
      setIsThinking(false);
    }, 900);
  };

  return (
    <main className="min-h-screen w-full bg-background text-on-surface font-inter">
      <Header />
      <section className="mx-auto max-w-6xl px-4 md:px-8 pb-20 pt-6">
        <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          {/* Chat */}
          <div className="rounded-2xl border border-outline/30 bg-surface shadow-sm">
            <div className="px-5 py-4 border-b border-outline/20">
              <h2 className="text-lg font-semibold">Resume Review</h2>
              <p className="text-sm text-on-surface/60">Chat with the AI to improve your resume.</p>
            </div>
            <div ref={listRef} className="h-[55vh] md:h-[60vh] overflow-y-auto px-5 py-4 space-y-3">
              {messages.map((m) => (
                <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={[
                      "max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm",
                      m.role === "user"
                        ? "bg-primary text-on-primary"
                        : "bg-surface-variant/40 text-on-surface border border-outline/20",
                    ].join(" ")}
                  >
                    {m.content}
                  </div>
                </div>
              ))}
              {isThinking && (
                <div className="flex items-center gap-2 text-xs text-on-surface/60">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse" /> <span>AI is typing…</span>
                </div>
              )}
            </div>
            <div className="border-t border-outline/20 p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send();
                }}
                className="flex items-center gap-2"
              >
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='Ask e.g. “Improve my experience bullets.”'
                  className="flex-1 rounded-xl bg-background px-4 py-3 text-sm outline-none border border-outline/30 focus:ring-4 focus:ring-primary/20"
                />
                <button type="submit" className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-on-primary shadow-sm hover:opacity-90">
                  Send
                </button>
              </form>
            </div>
          </div>

          {/* Insights (static for now) */}
          <aside className="rounded-2xl border border-outline/30 bg-surface shadow-sm p-5 space-y-4">
            <h3 className="text-base font-semibold">Quick Insights</h3>
            <ul className="space-y-2 text-sm text-on-surface/80">
              <li>• Summary: add a crisp “who you are + proof” line.</li>
              <li>• Convert task bullets → metric results.</li>
              <li>• Add ATS keywords for your target role.</li>
              <li>• Skills: group by category (FE, BE, Tools).</li>
            </ul>
          </aside>
        </div>
      </section>
    </main>
  );
}
