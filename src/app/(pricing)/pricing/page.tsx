"use client";
import { Header } from "@/components/Header/Header";
import Link from "next/link";
import { Check, Zap, Star, Building2, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    desc: "Perfect for trying AirInt with no commitment.",
    icon: <Zap size={20} />,
    color: "border-outline/30",
    badge: null,
    cta: "Get Started Free",
    ctaHref: "/sign-up",
    ctaStyle: "border border-outline/40 hover:border-tertiary",
    features: [
      "3 mock interview sessions",
      "Basic AI feedback",
      "1 resume analysis",
      "Dashboard access",
    ],
  },
  {
    name: "Pro",
    price: "$25",
    period: "/ month",
    desc: "For serious job seekers who want to practice regularly.",
    icon: <Star size={20} />,
    color: "border-tertiary shadow-lg shadow-tertiary/10",
    badge: "Most Popular",
    cta: "Upgrade to Pro",
    ctaHref: "/sign-up?plan=pro",
    ctaStyle: "bg-tertiary text-white hover:bg-tertiary/90",
    features: [
      "Unlimited mock interviews",
      "Full AI feedback with scoring",
      "Resume analyzer (unlimited)",
      "Question bank (2000+ questions)",
      "Progress analytics dashboard",
      "Priority email support",
    ],
  },
  {
    name: "Business",
    price: "$50",
    period: "/ month",
    desc: "For power users and teams who want the full toolkit.",
    icon: <Sparkles size={20} />,
    color: "border-outline/30",
    badge: null,
    cta: "Get Business",
    ctaHref: "/sign-up?plan=business",
    ctaStyle: "border border-outline/40 hover:border-tertiary",
    features: [
      "Everything in Pro",
      "Advanced voice & AI models",
      "Team dashboard & analytics",
      "Resume tailoring to JD",
      "Salary negotiation coach",
      "Dedicated account manager",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "tailored",
    desc: "End-to-end hiring workflows for companies and bootcamps.",
    icon: <Building2 size={20} />,
    color: "border-outline/30",
    badge: null,
    cta: "Contact Sales",
    ctaHref: "mailto:sales@airint.app",
    ctaStyle: "border border-outline/40 hover:border-tertiary",
    features: [
      "White-label interview platform",
      "Real engineer interviews",
      "Custom AI tuning",
      "ATS & HR integrations",
      "Bulk candidate screening",
      "24/7 enterprise support",
    ],
  },
];

const faqs = [
  { q: "Can I cancel anytime?", a: "Yes, you can cancel your subscription at any time with no penalties. You'll retain access until the end of your billing period." },
  { q: "Is there a free trial for paid plans?", a: "The Starter plan is free forever with 3 interview sessions. You can upgrade anytime once you're ready for unlimited access." },
  { q: "How realistic is the AI interviewer?", a: "Our AI is powered by state-of-the-art language and voice models trained on thousands of real interviews from FAANG and top-tier companies." },
  { q: "Can I use my resume to customize questions?", a: "Yes — the Pro plan and above supports resume-aware question generation. Upload your resume in Tools and enable Resume Mode before starting an interview." },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen w-full bg-background text-on-background font-inter">
      <Header />

      <section className="mx-auto max-w-6xl px-6 pt-14 pb-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="font-poppins text-5xl md:text-6xl font-bold leading-tight mb-4">
            Simple, <span className="gradient-text">transparent</span> pricing
          </h1>
          <p className="text-lg text-on-background/60 max-w-xl mx-auto">
            Start free. Upgrade when you&apos;re ready. No hidden fees, no lock-ins.
          </p>
        </div>

        {/* Plans */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 items-start mb-20">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl border-2 bg-surface p-6 flex flex-col card-hover ${plan.color}`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-tertiary text-white text-xs font-semibold">
                  {plan.badge}
                </div>
              )}
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl bg-tertiary/15 flex items-center justify-center text-tertiary">
                  {plan.icon}
                </div>
                <h3 className="text-lg font-bold">{plan.name}</h3>
              </div>
              <div className="mb-1">
                <span className="text-4xl font-bold font-poppins">{plan.price}</span>
                {plan.period !== "tailored" && (
                  <span className="text-sm text-on-background/50 ml-1">{plan.period}</span>
                )}
              </div>
              <p className="text-xs text-on-background/50 mb-5 leading-relaxed">{plan.desc}</p>
              <ul className="space-y-2.5 text-sm flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check size={14} className="text-tertiary shrink-0 mt-0.5" strokeWidth={2.5} />
                    <span className="text-on-background/80">{f}</span>
                  </li>
                ))}
              </ul>
              <Link href={plan.ctaHref}>
                <button className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${plan.ctaStyle}`}>
                  {plan.cta}
                </button>
              </Link>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="mb-20">
          <h2 className="font-poppins text-3xl font-bold text-center mb-8">Feature Comparison</h2>
          <div className="overflow-x-auto rounded-2xl border border-outline/20">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-outline/20 bg-surface">
                  <th className="text-left px-6 py-4 font-semibold text-on-background/70">Feature</th>
                  {["Starter", "Pro", "Business", "Enterprise"].map((p) => (
                    <th key={p} className="px-4 py-4 font-semibold text-center">{p}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ["Mock interviews", "3", "Unlimited", "Unlimited", "Unlimited"],
                  ["AI feedback detail", "Basic", "Full", "Full + Advanced", "Custom"],
                  ["Resume analysis", "1", "Unlimited", "Unlimited + JD match", "Custom"],
                  ["Question bank", "—", "2000+", "2000+", "Custom"],
                  ["Progress analytics", "—", "✓", "✓ Team", "✓ Custom"],
                  ["Voice models", "Standard", "Standard", "Premium", "Custom"],
                  ["Support", "Community", "Email", "Dedicated", "24/7 SLA"],
                ].map(([feature, ...vals]) => (
                  <tr key={feature} className="border-b border-outline/10 hover:bg-surface/50 transition-colors">
                    <td className="px-6 py-3.5 text-on-background/70">{feature}</td>
                    {vals.map((v, i) => (
                      <td key={i} className="px-4 py-3.5 text-center font-medium">
                        {v === "✓" ? <Check size={16} className="mx-auto text-tertiary" /> : v === "—" ? <span className="text-on-background/30">—</span> : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ */}
        <div>
          <h2 className="font-poppins text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="p-5 rounded-2xl border border-outline/20 bg-surface">
                <p className="font-semibold text-sm mb-2">{faq.q}</p>
                <p className="text-sm text-on-background/60 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
