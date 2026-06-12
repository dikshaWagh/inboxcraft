"use client";

import { UserSearch, FileText, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Paste Recruiter Profile",
    description:
      "Copy the recruiter’s LinkedIn profile, About section, or career highlights to give AI context.",
    icon: UserSearch,
  },
  {
    number: "02",
    title: "Add Your Background",
    description:
      "Tell us about your skills, projects, experience, and the role you're targeting.",
    icon: FileText,
  },
  {
    number: "03",
    title: "Generate Email",
    description:
      "Our AI crafts a personalized outreach email designed to feel natural, relevant, and professional.",
    icon: Sparkles,
  },
];

export default function HowItWorks() {
  return (
    <section className="relative bg-black py-32 px-6 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-yellow-600/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="text-center mb-20">
          <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 backdrop-blur-xl">
            Simple Process
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
            How It Works
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">
            Create highly personalized cold outreach emails in just three
            simple steps.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="group relative rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-purple-500/30 hover:bg-white/[0.07]"
              >
                {/* Number */}
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-5xl font-bold text-white/10">
                    {step.number}
                  </span>

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="mb-4 text-2xl font-semibold text-white">
                  {step.title}
                </h3>

                <p className="leading-relaxed text-gray-400">
                  {step.description}
                </p>

                {/* Hover Glow */}
                <div className="absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}