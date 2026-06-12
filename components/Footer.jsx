"use client";

// import { Mail, Linkedin, Link } from "lucide-react";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black px-6 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black font-bold">
                ✉
              </div>

              <span className="text-2xl font-bold text-white">
                InboxCraft
              </span>
            </div>

            <p className="mt-6 max-w-md text-gray-400">
              Generate personalized recruiter outreach emails using AI.
              Build meaningful professional connections faster.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col items-start md:items-end">
            <h3 className="text-white font-semibold mb-6">
              Connect
            </h3>

            <div className="space-y-4">
              <a
                href="#"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition"
              >
                <FaGithub size={18} />
                    GitHub
              </a>

              <a
                href="#"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition"
              >
                <FaLinkedin size={18} />
                LinkedIn
              </a>

              <a
                href="#"
                className="flex items-center gap-3 text-gray-400 hover:text-white transition"
              >
                <Mail size={18} />
                Contact
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          © 2026 InboxCraft. Built with Next.js, Tailwind & AI.
        </div>
      </div>
    </footer>
  );
}