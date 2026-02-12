"use client";

import { useState } from "react";
import type { LearningPath } from "@/lib/types";

export default function LearnPage() {
  const [path, setPath] = useState<LearningPath | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate() {
    setLoading(true);
    setError("");
    setPath(null);
    const res = await fetch("/api/learn");
    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Failed to generate learning path.");
      setLoading(false);
      return;
    }
    const data = await res.json();
    setPath(data);
    setLoading(false);
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-1">📚 Learning Path</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">
        Generate a personalized learning path based on your skills and role from
        Microsoft Learn.
      </p>

      <button
        onClick={generate}
        disabled={loading}
        className="px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white rounded-xl font-medium disabled:opacity-50 transition-all hover:scale-105 shadow-lg shadow-violet-500/25"
      >
        {loading ? "⏳ Generating..." : "✨ Generate Learning Path"}
      </button>

      {error && (
        <div className="mt-4 p-4 rounded-xl bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400">
          {error}
        </div>
      )}

      {path && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold mb-2">{path.title}</h2>
          <p className="text-slate-500 dark:text-slate-400">{path.description}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 mb-4">
            Source: {path.source}
          </p>

          {path.modules.length === 0 ? (
            <div className="text-center py-12 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
              <p className="text-slate-500 dark:text-slate-400">No matching modules found. Try adding more skills.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {path.modules.map((mod, i) => (
                <a
                  key={mod.uid}
                  href={mod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-4 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 transition-all hover:scale-[1.01] hover:shadow-md hover:border-violet-300 dark:hover:border-violet-500/50"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-xs font-bold text-white shadow-md">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-medium text-violet-600 dark:text-violet-400">
                        {mod.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                        {mod.summary}
                      </p>
                      <div className="flex gap-3 mt-2 text-xs text-slate-400 dark:text-slate-500">
                        <span>⏱ {mod.duration_in_minutes} min</span>
                        {(mod.products || []).length > 0 && (
                          <span>{(mod.products || []).slice(0, 3).join(", ")}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
