"use client";

import { ArrowDown } from "lucide-react";

export default function ExampleTransformation() {
  return (
    <section className="relative bg-black px-6 py-32 overflow-hidden">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300 backdrop-blur-xl">
            AI Transformation
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-bold text-white">
            See The Magic
          </h2>

          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Turn raw recruiter information into a personalized outreach email in
            seconds.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 items-center">
          {/* Input Card */}
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8">
            <div className="mb-6 flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <div className="h-3 w-3 rounded-full bg-yellow-500" />
              <div className="h-3 w-3 rounded-full bg-green-500" />
            </div>

            <h3 className="text-xl font-semibold text-white mb-6">
              Recruiter Profile
            </h3>

            <div className="space-y-4 text-gray-400">
              <p>
                <strong className="text-white">Sarah Johnson</strong>
              </p>

              <p>Senior Product Designer at Airbnb</p>

              <p>Leading AI Design Initiatives</p>

              <p>10+ years experience in UX & Product Design</p>

              <p>Mentors emerging designers worldwide</p>
            </div>
          </div>

          {/* Output Card */}
          <div className="rounded-3xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 backdrop-blur-xl p-8">
            <div className="mb-6 flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <div className="h-3 w-3 rounded-full bg-yellow-500" />
              <div className="h-3 w-3 rounded-full bg-green-500" />
            </div>

            <h3 className="text-xl font-semibold text-white mb-6">
              Generated Email
            </h3>

            <div className="space-y-4 text-gray-300">
              <p>
                <strong>Subject:</strong> Inspired by Your AI Design Leadership
                at Airbnb
              </p>

              <p>
                Hi Sarah,
              </p>

              <p>
                I recently came across your profile and was particularly
                impressed by your work leading AI design initiatives at Airbnb.
              </p>

              <p>
                I'm currently pursuing an M.Tech in IT while building expertise
                in React, UI/UX design, and product thinking.
              </p>

              <p>
                I'd love to connect and learn more about your experience and any
                advice you might have for aspiring Product Designers.
              </p>

              <p>Best regards,</p>
              <p>Diksha</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <div className="rounded-full border border-white/10 bg-white/5 p-4">
            <ArrowDown className="text-white" />
          </div>
        </div>
      </div>
    </section>
  );
}