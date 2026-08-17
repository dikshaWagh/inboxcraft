"use client";

import { useMemo, useState } from "react";
import { scoreEmail } from "@/utils/spamScore";
import { ChevronDown, ChevronUp, AlertTriangle, CheckCircle2 } from "lucide-react";

interface QualityScoreProps {
  subject: string;
  body: string;
}

const gradeColors: Record<string, string> = {
  Excellent: "text-green-600 bg-green-50 border-green-200",
  Good: "text-blue-600 bg-blue-50 border-blue-200",
  "Needs Work": "text-amber-600 bg-amber-50 border-amber-200",
  Poor: "text-red-600 bg-red-50 border-red-200",
};

const barColors: Record<string, string> = {
  Excellent: "bg-green-500",
  Good: "bg-blue-500",
  "Needs Work": "bg-amber-500",
  Poor: "bg-red-500",
};

export default function QualityScore({ subject, body }: QualityScoreProps) {
  const [expanded, setExpanded] = useState(false);
  const result = useMemo(() => scoreEmail(subject, body), [subject, body]);

  if (!body?.trim()) return null;

  return (
    <div className={`rounded-xl border p-4 ${gradeColors[result.grade]} transition-colors`}>
      <button
        onClick={() => setExpanded((e) => !e)}
        className="flex w-full items-center justify-between text-left"
      >
        <div className="flex items-center gap-3">
          <div className="text-2xl font-bold">{result.score}/100</div>
          <div>
            <div className="font-semibold">{result.grade}</div>
            <div className="text-xs opacity-70">Email quality score</div>
          </div>
        </div>
        {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>

      {/* score bar */}
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-black/10">
        <div
          className={`h-full ${barColors[result.grade]} transition-all duration-500`}
          style={{ width: `${result.score}%` }}
        />
      </div>

      {expanded && (
        <div className="mt-4 space-y-3">
          {result.breakdown.map((item) => (
            <div key={item.label} className="text-sm">
              <div className="flex items-center justify-between">
                <span className="font-medium">{item.label}</span>
                <span className="opacity-70">
                  {item.points}/{item.maxPoints}
                </span>
              </div>
              <p className="mt-0.5 flex items-start gap-1.5 text-xs opacity-80">
                {item.points >= item.maxPoints * 0.7 ? (
                  <CheckCircle2 size={13} className="mt-0.5 shrink-0" />
                ) : (
                  <AlertTriangle size={13} className="mt-0.5 shrink-0" />
                )}
                {item.note}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
