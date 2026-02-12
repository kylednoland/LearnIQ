"use client";

import { useEffect, useState } from "react";
import type { Profile } from "@/lib/types";

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch("/api/profile")
      .then((res) => res.json())
      .then(setProfile);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    setSaved(false);
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
    const updated = await res.json();
    setProfile(updated);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  if (!profile)
    return (
      <div className="text-center py-12 text-slate-500 dark:text-slate-400">
        Loading...
      </div>
    );

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-1">👤 Profile Setup</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-6">
        Tell us about yourself to personalize your learning experience.
      </p>
      <form
        onSubmit={handleSubmit}
        className="space-y-5 p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50"
      >
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
            className="w-full rounded-lg px-3 py-2.5 outline-none bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Role / Title</label>
          <input
            type="text"
            value={profile.role}
            onChange={(e) => setProfile({ ...profile, role: e.target.value })}
            className="w-full rounded-lg px-3 py-2.5 outline-none bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
            placeholder="e.g. Software Engineer, Data Analyst"
          />
        </div>
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="mentor"
            checked={profile.availableAsMentor}
            onChange={(e) =>
              setProfile({ ...profile, availableAsMentor: e.target.checked })
            }
            className="w-4 h-4 accent-violet-500"
          />
          <label htmlFor="mentor" className="text-sm">
            Available as Mentor
          </label>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            id="network"
            checked={profile.openToNetworking}
            onChange={(e) =>
              setProfile({ ...profile, openToNetworking: e.target.checked })
            }
            className="w-4 h-4 accent-violet-500"
          />
          <label htmlFor="network" className="text-sm">
            Open to Networking
          </label>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white rounded-lg font-medium disabled:opacity-50 transition-all hover:scale-105 shadow-md shadow-violet-500/25"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>
          {saved && (
            <span className="text-sm font-medium text-emerald-500">
              ✓ Saved!
            </span>
          )}
        </div>
      </form>
    </div>
  );
}
