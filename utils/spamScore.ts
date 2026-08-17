/**
 * Heuristic-based email quality / spam-risk scorer.
 * No AI call — pure text analysis, runs instantly client or server side.
 *
 * Usage:
 *   const result = scoreEmail(subject, body);
 */

export interface ScoreBreakdown {
  label: string;
  points: number;
  maxPoints: number;
  note: string;
}

export interface EmailScoreResult {
  score: number; // 0-100
  grade: "Excellent" | "Good" | "Needs Work" | "Poor";
  breakdown: ScoreBreakdown[];
  flaggedPhrases: string[];
}

// Common spam-trigger words/phrases (cold outreach specific + generic)
const SPAM_PHRASES = [
  "act now",
  "limited time",
  "click here",
  "buy now",
  "free money",
  "guarantee",
  "no obligation",
  "risk-free",
  "cash bonus",
  "once in a lifetime",
  "dear sir/madam",
  "dear hiring manager", // too generic for a "personalized" email
  "to whom it may concern",
  "urgent",
  "act immediately",
  "100% free",
  "winner",
  "congratulations you",
  "amazing opportunity",
  "don't miss out",
];

// Words that indicate genuine personalization when referencing the recipient
const PERSONALIZATION_SIGNALS = [
  "your recent",
  "i noticed",
  "i saw",
  "i read",
  "congrats on",
  "congratulations on",
  "your work on",
  "your post about",
  "your team",
  "at your company",
];

function countOccurrences(haystack: string, needle: string): number {
  return haystack.split(needle).length - 1;
}

export function scoreEmail(subject: string, body: string): EmailScoreResult {
  const fullText = `${subject}\n${body}`;
  const lowerText = fullText.toLowerCase();
  const words = body.trim().split(/\s+/).filter(Boolean);
  const wordCount = words.length;

  const breakdown: ScoreBreakdown[] = [];
  const flaggedPhrases: string[] = [];

  // ---- 1. Length check (cold emails should be short: 50-150 words ideal) ----
  let lengthPoints = 0;
  let lengthNote = "";
  if (wordCount === 0) {
    lengthNote = "Email body is empty.";
  } else if (wordCount < 40) {
    lengthPoints = 12;
    lengthNote = `Only ${wordCount} words — may feel too thin or low-effort.`;
  } else if (wordCount <= 150) {
    lengthPoints = 20;
    lengthNote = `${wordCount} words — ideal length for a cold email.`;
  } else if (wordCount <= 220) {
    lengthPoints = 14;
    lengthNote = `${wordCount} words — a bit long, consider trimming.`;
  } else {
    lengthPoints = 6;
    lengthNote = `${wordCount} words — too long, recipients will skim or skip.`;
  }
  breakdown.push({ label: "Length", points: lengthPoints, maxPoints: 20, note: lengthNote });

  // ---- 2. Spam phrase detection ----
  let spamHits = 0;
  for (const phrase of SPAM_PHRASES) {
    const count = countOccurrences(lowerText, phrase);
    if (count > 0) {
      spamHits += count;
      flaggedPhrases.push(phrase);
    }
  }
  const spamPoints = Math.max(0, 25 - spamHits * 8);
  breakdown.push({
    label: "Spam-trigger phrases",
    points: spamPoints,
    maxPoints: 25,
    note:
      spamHits === 0
        ? "No common spam-trigger phrases detected."
        : `Found ${spamHits} spam-trigger phrase(s): ${flaggedPhrases.join(", ")}.`,
  });

  // ---- 3. Personalization density ----
  let personalizationHits = 0;
  for (const signal of PERSONALIZATION_SIGNALS) {
    if (lowerText.includes(signal)) personalizationHits++;
  }
  // Also reward mentioning a proper noun-ish capitalized word beyond sentence starts (rough proxy for names/companies)
  const capitalizedMidSentence = (body.match(/(?<!^|\. )[A-Z][a-z]{2,}/g) || []).length;
  const personalizationScore = Math.min(
    25,
    personalizationHits * 8 + Math.min(10, capitalizedMidSentence)
  );
  breakdown.push({
    label: "Personalization density",
    points: personalizationScore,
    maxPoints: 25,
    note:
      personalizationHits === 0
        ? "Little to no specific personalization detected — email may read as generic."
        : `Found ${personalizationHits} personalization signal(s) referencing the recipient.`,
  });

  // ---- 4. Call-to-action clarity ----
  const ctaPatterns = [
    /would you be (open|available|willing)/i,
    /do you have \d+ ?(min|minutes)/i,
    /can we (schedule|set up|hop on|grab)/i,
    /let me know if/i,
    /happy to (send|share|chat|talk)/i,
    /worth a (quick )?(chat|call)/i,
  ];
  const ctaMatches = ctaPatterns.filter((p) => p.test(body)).length;
  const hasQuestionMark = /\?/.test(body);
  let ctaPoints = 0;
  let ctaNote = "";
  if (ctaMatches > 0) {
    ctaPoints = 20;
    ctaNote = "Clear, specific call-to-action detected.";
  } else if (hasQuestionMark) {
    ctaPoints = 12;
    ctaNote = "Ends with a question, but CTA could be more specific (e.g. propose a time).";
  } else {
    ctaPoints = 4;
    ctaNote = "No clear call-to-action found — recipient may not know the next step.";
  }
  breakdown.push({ label: "Call-to-action clarity", points: ctaPoints, maxPoints: 20, note: ctaNote });

  // ---- 5. Subject line quality ----
  const subjectWordCount = subject.trim().split(/\s+/).filter(Boolean).length;
  const subjectHasSpam = SPAM_PHRASES.some((p) => subject.toLowerCase().includes(p));
  const subjectAllCaps = subject.length > 3 && subject === subject.toUpperCase();
  let subjectPoints = 10;
  let subjectNote = "Subject line looks clean.";
  if (!subject.trim()) {
    subjectPoints = 0;
    subjectNote = "Missing subject line.";
  } else if (subjectAllCaps) {
    subjectPoints = 2;
    subjectNote = "ALL CAPS subject lines trigger spam filters.";
  } else if (subjectHasSpam) {
    subjectPoints = 3;
    subjectNote = "Subject line contains a spam-trigger phrase.";
  } else if (subjectWordCount > 9) {
    subjectPoints = 6;
    subjectNote = "Subject line is a bit long — aim for under 9 words.";
  }
  breakdown.push({ label: "Subject line", points: subjectPoints, maxPoints: 10, note: subjectNote });

  const score = breakdown.reduce((sum, b) => sum + b.points, 0);

  let grade: EmailScoreResult["grade"];
  if (score >= 85) grade = "Excellent";
  else if (score >= 65) grade = "Good";
  else if (score >= 45) grade = "Needs Work";
  else grade = "Poor";

  return { score, grade, breakdown, flaggedPhrases };
}
