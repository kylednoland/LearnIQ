"use client";

import { useEffect, useState } from "react";
import type { Profile } from "@/lib/types";

export default function NetworkPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/profile")
      .then((res) => res.json())
      .then(setProfile);
  }, []);

  async function toggle(field: "availableAsMentor" | "openToNetworking") {
    if (!profile) return;
    setSaving(true);
    const updated = { ...profile, [field]: !profile[field] };
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    setProfile(await res.json());
    setSaving(false);
  }

  if (!profile)
    return (
      <div className="text-center py-12 text-slate-500 dark:text-slate-400">
        Loading...
      </div>
    );

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-1">🤝 Mentoring &amp; Networking</h1>
      <p className="text-slate-500 dark:text-slate-400 mb-8">
        Toggle your availability for mentoring and networking.
      </p>

      <div className="space-y-4">
        <ToggleCard
          icon="🎓"
          title="Available as Mentor"
          description="Let others know you're open to mentoring."
          enabled={profile.availableAsMentor}
          onToggle={() => toggle("availableAsMentor")}
          disabled={saving}
        />
        <ToggleCard
          icon="🌐"
          title="Open to Networking"
          description="Signal that you're open to connecting with peers."
          enabled={profile.openToNetworking}
          onToggle={() => toggle("openToNetworking")}
          disabled={saving}
        />
      </div>
    </div>
  );
}

function ToggleCard({
  icon,
  title,
  description,
  enabled,
  onToggle,
  disabled,
}: {
  icon: string;
  title: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
  disabled: boolean;
}) {
  return (
    <div className="p-5 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 flex items-center justify-between transition-all">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icon}</span>
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>
      </div>
      <button
        onClick={onToggle}
        disabled={disabled}
        className={`relative w-12 h-6 rounded-full transition-all duration-300 flex-shrink-0 ${
          enabled
            ? "bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-md shadow-violet-500/25"
            : "bg-slate-300 dark:bg-slate-600"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-300 ${
            enabled ? "translate-x-6" : ""
          }`}
        />
      </button>
    </div>
  );
}
