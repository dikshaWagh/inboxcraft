"use client";

import { Sparkles } from "lucide-react";
import { useState } from "react";

const toneOptions = [
  "Professional",
  "Friendly",
  "Confident",
  "Concise",
  "Enthusiastic",
];

interface GenerateFormProps {
  setResult: React.Dispatch<
    React.SetStateAction<{
      subject: string;
      email: string;
    }>
  >;
}



export default function GenerateForm({
  setResult,
}: GenerateFormProps){
  const [loading, setLoading] = useState(false);
const [linkedinProfile, setLinkedinProfile] = useState("");
const [background, setBackground] = useState("");
const [targetRole, setTargetRole] = useState("");
const [tone, setTone] = useState("Professional");

const handleGenerate = async () => {
  try {
    setLoading(true);

    const response = await fetch("/api/generate/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        linkedinProfile,
        background,
        targetRole,
        tone,
      }),
    });

    const data = await response.json();

    // console.log(data);
    setResult(data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  return (
    <section className="relative py-32 px-6 bg-black">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 backdrop-blur-xl">
            <Sparkles size={16} />
            AI Email Generator
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
            Generate Your Outreach Email
          </h2>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Paste the recruiter&apos;s LinkedIn profile, tell us about yourself,
            and let AI create a personalized outreach email.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 md:p-12">
          {/* Recruiter Profile */}
          <div className="mb-8">
            <label className="block text-white font-medium mb-3">
              Recruiter&apos;s LinkedIn Profile
            </label>

            <textarea
              value={linkedinProfile}
              onChange={(e) => setLinkedinProfile(e.target.value)}
              placeholder="Paste the LinkedIn profile content here..."
              rows={8}
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white placeholder:text-gray-500 outline-none focus:border-purple-500"
            />
          </div>

          {/* Background */}
          <div className="mb-8">
            <label className="block text-white font-medium mb-3">
              Your Background
            </label>

            <textarea
              value={background}
              onChange={(e) => setBackground(e.target.value)}
              placeholder="Example: I'm an M.Tech IT student with experience in UI/UX design, React, Figma, and freelancing..."
              rows={6}
              className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white placeholder:text-gray-500 outline-none focus:border-purple-500"
            />
          </div>

          {/* Target Role */}
          
          {/* Target Role */}
<div className="mb-10">
  <label className="block text-white font-medium mb-3">
    Target Role
  </label>

  <input
    type="text"
    value={targetRole}
    onChange={(e) => setTargetRole(e.target.value)}
    placeholder="Product Designer"
    className="w-full rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-white placeholder:text-gray-500 outline-none focus:border-purple-500"
  />
</div>

{/* Tone Selection */}
<div className="mb-10">
  <label className="block text-white font-medium mb-3">
    Email Tone
  </label>

  <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
    {toneOptions.map((item) => (
      <button
        key={item}
        type="button"
        onClick={() => setTone(item)}
        className={`rounded-xl border px-4 py-3 transition-all ${
          tone === item
            ? "border-purple-500 bg-purple-500 text-white"
            : "border-white/10 bg-black/30 text-gray-300 hover:border-purple-400"
        }`}
      >
        {item}
      </button>
    ))}
  </div>
</div>
          {/* CTA */}
          <button
  disabled={loading}
            onClick={handleGenerate}
            className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-lg font-semibold text-black transition-all hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Sparkles
              size={18}
              className="transition-transform group-hover:rotate-12"
            />
            {loading ? "Generating..." : "Generate Personalized Email"}
          </button>
        </div>
      </div>
    </section>
  );
}
