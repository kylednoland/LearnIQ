"use client";

import { useEffect, useState } from "react";
import type { TrendingTopic } from "@/lib/types";

export default function TrendingPage() {
  const [topics, setTopics] = useState<TrendingTopic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/trending")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch trending topics");
        return res.json();
      })
      .then(setTopics)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-1">🔥 Trending Topics</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">
        Suggested learning areas based on recently updated content on Microsoft
        Learn. Always up to date.
      </p>

      {loading && (
        <div className="text-center py-12">
          <p className="text-4xl mb-3 animate-pulse">🔍</p>
          <p className="text-slate-500 dark:text-slate-400">Loading trending topics...</p>
        </div>
      )}
      {error && (
        <div className="p-4 rounded-xl bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400">
          {error}
        </div>
      )}

      {!loading && !error && topics.length === 0 && (
        <div className="text-center py-12 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
          <p className="text-slate-500 dark:text-slate-400">No trending topics found.</p>
        </div>
      )}

      <div className="space-y-4">
        {topics.map((topic, i) => (
          <div
            key={topic.topic}
            className="rounded-xl p-5 bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 transition-all hover:shadow-md hover:border-violet-300 dark:hover:border-violet-500/50"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                {i < 3 && <span className="text-lg">{i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉"}</span>}
                <h2 className="text-lg font-semibold">{topic.topic}</h2>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full font-medium bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                {topic.count} updated module{topic.count !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="space-y-1">
              {topic.recentModules.map((mod) => (
                <a
                  key={mod.uid}
                  href={mod.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <p className="font-medium text-sm text-violet-600 dark:text-violet-400">
                    {mod.title}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                    Updated: {new Date(mod.last_modified).toLocaleDateString()}{" "}
                    · ⏱ {mod.duration_in_minutes} min
                  </p>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
