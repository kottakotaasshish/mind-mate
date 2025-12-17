// src/pages/Analyze.tsx
import { useState } from "react";
import { DEMO_SAMPLES } from "../lib/demoSamples";

const EMOJI: Record<string, string> = {
  joy: "😊",
  sadness: "😢",
  fear: "😨",
  anger: "😠",
  neutral: "😐",
};

export default function Analyze() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    emotion: string;
    confidence: number;
    scores: Record<string, number>;
  } | null>(null);

  // ------------------------------
  // Hardcoded mini emotion analyzer
  // ------------------------------
  const run = async () => {
    setLoading(true);
    setResult(null);

    const t = text.toLowerCase();

    const rules: Record<string, string[]> = {
      joy: ["happy", "great", "love", "excited", "good"],
      sadness: ["sad", "down", "cry", "lonely", "upset"],
      fear: ["afraid", "scared", "anxious", "worry", "tension", "tense"],
      anger: ["angry", "mad", "furious", "annoyed", "irritated"],
    };

    let winner = "neutral";
    let max = 0;

    const scores: Record<string, number> = {
      joy: 0,
      sadness: 0,
      fear: 0,
      anger: 0,
      neutral: 0,
    };

    for (const [emo, words] of Object.entries(rules)) {
      const count = words.reduce((acc, w) => acc + (t.includes(w) ? 1 : 0), 0);
      scores[emo] = count;
      if (count > max) {
        max = count;
        winner = emo;
      }
    }

    if (winner === "neutral") scores.neutral = 1;

    setResult({
      emotion: winner,
      confidence: max ? Math.min(0.9, 0.5 + max * 0.1) : 0.5,
      scores,
    });

    setLoading(false);
  };

  return (
    <section className="p-6 bg-white rounded-2xl shadow-sm">
      <h2 className="text-xl font-semibold mb-3">Emotion Analyzer</h2>

      <div className="flex gap-2 flex-wrap mb-3">
        {DEMO_SAMPLES.map((s, i) => (
          <button
            key={i}
            onClick={() => setText(s)}
            className="px-3 py-1 rounded-full bg-gray-100 text-sm"
          >
            Sample {i + 1}
          </button>
        ))}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full h-32 border rounded-xl p-3 mb-3"
        placeholder="Type your feelings..."
      />

      <button
        disabled={loading || !text.trim()}
        onClick={run}
        className="px-4 py-2 rounded-xl bg-blue-600 text-white disabled:opacity-50"
      >
        {loading ? "Analyzing…" : "Analyze"}
      </button>

      {result && (
        <div className="mt-4 p-4 border rounded-xl">
          <div className="text-lg font-medium">
            Result: {EMOJI[result.emotion]} {result.emotion.toUpperCase()}{" "}
            <span className="text-gray-500 text-sm">
              ({(result.confidence * 100).toFixed(0)}%)
            </span>
          </div>

          <ul className="mt-2 text-sm text-gray-700 grid grid-cols-2 gap-1">
            {Object.entries(result.scores).map(([k, v]) => (
              <li key={k} className="flex justify-between">
                <span>{k}</span>
                <span>{v}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
