"use client";

import { useState } from "react";

const EXAMPLES = [
  { label: "Black holes", emoji: "🕳️" },
  { label: "The internet", emoji: "🌐" },
  { label: "Why we dream", emoji: "💭" },
  { label: "The stock market", emoji: "📈" },
  { label: "DNA", emoji: "🧬" },
  { label: "Gravity", emoji: "🍎" },
];

const fs = "var(--font-syne), sans-serif";
const ff = "var(--font-figtree), sans-serif";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [explanation, setExplanation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [askedTopic, setAskedTopic] = useState("");

  const explain = async (t: string) => {
    const trimmed = t.trim();
    if (!trimmed) return;
    setLoading(true);
    setError("");
    setExplanation("");
    setAskedTopic(trimmed);

    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: trimmed }),
      });
      const data = await res.json();
      if (!res.ok || data.error) throw new Error(data.error ?? "API error");
      setExplanation(data.explanation);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setExplanation("");
    setTopic("");
    setAskedTopic("");
    setError("");
  };

  return (
    <main
      className="min-h-screen py-16 px-4"
      style={{ fontFamily: ff }}
    >
      <div className="max-w-2xl mx-auto">

        {/* OpenAI logo mark */}
        <div className="flex justify-center mb-10">
          <div
            className="flex items-center gap-2.5 px-4 py-2 rounded-full text-sm font-semibold"
            style={{
              border: "1px solid var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--muted)",
              fontFamily: fs,
              letterSpacing: "0.04em",
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                backgroundColor: "var(--green)",
                display: "inline-block",
                boxShadow: "0 0 8px var(--green)",
              }}
            />
          </div>
        </div>

        {/* Heading */}
        <div className="text-center mb-12">
          <h1
            className="font-extrabold leading-none mb-4"
            style={{
              fontFamily: fs,
              fontSize: "clamp(3rem, 11vw, 5rem)",
              color: "var(--text)",
              letterSpacing: "-0.03em",
            }}
          >
            Explain it like
            <br />
            <span style={{ color: "var(--green)" }}>I&apos;m 5.</span>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: "1.05rem" }}>
            Any topic. Super simple. Instantly.
          </p>
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => { e.preventDefault(); explain(topic); }}
          className="mb-4"
        >
          <div
            className="flex gap-2 p-1.5 rounded-2xl"
            style={{
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
              boxShadow: "0 0 0 1px rgba(255,255,255,0.03)",
            }}
          >
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Try: black holes, inflation, photosynthesis..."
              className="flex-1 px-4 py-3 bg-transparent text-base focus:outline-none"
              style={{ color: "var(--text)", fontFamily: ff }}
              autoFocus
            />
            <button
              type="submit"
              disabled={loading || !topic.trim()}
              className="px-6 py-3 rounded-xl font-bold text-sm transition-all active:scale-95"
              style={{
                backgroundColor:
                  topic.trim() && !loading ? "var(--green)" : "var(--surface2)",
                color: topic.trim() && !loading ? "white" : "var(--muted)",
                fontFamily: fs,
                letterSpacing: "0.02em",
                cursor: topic.trim() && !loading ? "pointer" : "not-allowed",
                transition: "background-color 0.15s, color 0.15s",
              }}
            >
              {loading ? "..." : "Explain →"}
            </button>
          </div>
        </form>

        {/* Example chips */}
        <div className="flex flex-wrap gap-2 mb-12 justify-center">
          {EXAMPLES.map(({ label, emoji }) => (
            <button
              key={label}
              onClick={() => { setTopic(label); explain(label); }}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-all hover:scale-105 active:scale-95"
              style={{
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                color: "var(--muted)",
                fontFamily: ff,
              }}
            >
              {emoji} {label}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-16 fade-in">
            <div className="thinking-emoji text-4xl mb-5">🤔</div>
            <p style={{ color: "var(--muted)", fontFamily: fs, fontSize: "1rem", letterSpacing: "0.04em" }}>
              THINKING...
            </p>
          </div>
        )}

        {/* Error */}
        {error && !loading && (
          <div
            className="rounded-2xl p-5 mb-6 fade-in"
            style={{
              backgroundColor: "rgba(255,107,107,0.08)",
              border: "1px solid rgba(255,107,107,0.25)",
            }}
          >
            <p style={{ color: "var(--danger)", fontFamily: ff, fontSize: "0.95rem" }}>
              ⚠️ {error}
            </p>
          </div>
        )}

        {/* Result */}
        {explanation && !loading && (
          <div
            className="result-card rounded-2xl p-8"
            style={{
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
              boxShadow: "0 0 40px rgba(16,163,127,0.06)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center gap-3 mb-6 pb-5"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <span
                className="px-3 py-1.5 rounded-lg text-sm font-semibold"
                style={{
                  backgroundColor: "var(--green-glow)",
                  color: "var(--green)",
                  fontFamily: fs,
                  letterSpacing: "0.02em",
                }}
              >
                ELI5
              </span>
              <h2
                className="text-xl font-bold"
                style={{ fontFamily: fs, color: "var(--text)", letterSpacing: "-0.01em" }}
              >
                {askedTopic}
              </h2>
            </div>

            {/* Paragraphs */}
            <div className="space-y-4">
              {explanation.split("\n\n").filter(Boolean).map((para, i) => (
                <p
                  key={i}
                  style={{
                    color: "#C8C8C8",
                    fontSize: "1.02rem",
                    lineHeight: "1.8",
                    fontFamily: ff,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Footer */}
            <div
              className="mt-8 pt-5 flex items-center justify-between"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <button
                onClick={reset}
                className="text-sm font-semibold transition-opacity hover:opacity-60"
                style={{ color: "var(--green)", fontFamily: fs, letterSpacing: "0.02em" }}
              >
                ← Ask something else
              </button>
              <span style={{ color: "var(--border)", fontSize: "0.8rem", fontFamily: ff }}>
                gpt-5.4-mini
              </span>
            </div>
          </div>
        )}

        {/* Footer */}
        <p className="text-center mt-16 text-xs" style={{ color: "#333", fontFamily: ff }}>
          ELI5 · Built with Next.js & OpenAI
        </p>
      </div>
    </main>
  );
}
