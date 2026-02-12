"use client";

import { useEffect, useState, useRef } from "react";
import type { Skill } from "@/lib/types";

const LEVELS = ["beginner", "intermediate", "advanced", "expert"] as const;
const MAX_SKILLS = 25;

interface SkillSuggestion {
  name: string;
  category: string;
}

// Top 50 Microsoft skill names for client-side autocomplete
const SKILL_NAMES = [
  "Azure Virtual Machines", "Azure Kubernetes Service (AKS)", "Azure Functions", "Azure App Service", "Azure Container Apps",
  "Azure SQL Database", "Azure Cosmos DB", "Azure Data Factory", "Azure Synapse Analytics", "Microsoft Fabric",
  "Azure OpenAI Service", "Azure AI Studio", "Azure Cognitive Services", "Azure Machine Learning", "Copilot Studio",
  "Azure Networking", "Azure Storage", "Azure Active Directory / Entra ID", "Azure Monitor", "Azure Resource Manager (ARM)",
  "Microsoft Defender for Cloud", "Azure Key Vault", "Microsoft Sentinel", "Azure Policy & Governance", "Zero Trust Security",
  "Azure DevOps", "GitHub Actions", "Infrastructure as Code (Bicep/Terraform)", "CI/CD Pipelines", "Azure API Management",
  "Microsoft Teams Development", "SharePoint Online", "Microsoft Graph API", "Power Automate", "Power Apps",
  "Power BI", "Microsoft Intune", "Exchange Online", "Microsoft Viva", "Microsoft Purview",
  "C# / .NET", "TypeScript", "Python", "SQL / T-SQL", "PowerShell",
  "Cloud Architecture", "Microservices", "Serverless Computing", "Data Engineering", "Solution Architecture",
];

// Category lookup
const SKILL_CATEGORIES: Record<string, string> = {
  "Azure Virtual Machines": "Azure Compute", "Azure Kubernetes Service (AKS)": "Azure Compute", "Azure Functions": "Azure Compute", "Azure App Service": "Azure Compute", "Azure Container Apps": "Azure Compute",
  "Azure SQL Database": "Azure Data", "Azure Cosmos DB": "Azure Data", "Azure Data Factory": "Azure Data", "Azure Synapse Analytics": "Azure Data", "Microsoft Fabric": "Azure Data",
  "Azure OpenAI Service": "Azure AI", "Azure AI Studio": "Azure AI", "Azure Cognitive Services": "Azure AI", "Azure Machine Learning": "Azure AI", "Copilot Studio": "Azure AI",
  "Azure Networking": "Azure Infrastructure", "Azure Storage": "Azure Infrastructure", "Azure Active Directory / Entra ID": "Azure Infrastructure", "Azure Monitor": "Azure Infrastructure", "Azure Resource Manager (ARM)": "Azure Infrastructure",
  "Microsoft Defender for Cloud": "Azure Security", "Azure Key Vault": "Azure Security", "Microsoft Sentinel": "Azure Security", "Azure Policy & Governance": "Azure Security", "Zero Trust Security": "Azure Security",
  "Azure DevOps": "DevOps & Development", "GitHub Actions": "DevOps & Development", "Infrastructure as Code (Bicep/Terraform)": "DevOps & Development", "CI/CD Pipelines": "DevOps & Development", "Azure API Management": "DevOps & Development",
  "Microsoft Teams Development": "Microsoft 365", "SharePoint Online": "Microsoft 365", "Microsoft Graph API": "Microsoft 365", "Power Automate": "Microsoft 365", "Power Apps": "Microsoft 365",
  "Power BI": "Microsoft 365", "Microsoft Intune": "Microsoft 365", "Exchange Online": "Microsoft 365", "Microsoft Viva": "Microsoft 365", "Microsoft Purview": "Microsoft 365",
  "C# / .NET": "Development", "TypeScript": "Development", "Python": "Development", "SQL / T-SQL": "Development", "PowerShell": "Development",
  "Cloud Architecture": "Architecture & Design", "Microservices": "Architecture & Design", "Serverless Computing": "Architecture & Design", "Data Engineering": "Architecture & Design", "Solution Architecture": "Architecture & Design",
};

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState<Skill["level"]>("beginner");
  const [autocomplete, setAutocomplete] = useState<string[]>([]);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const [trendingSuggestions, setTrendingSuggestions] = useState<SkillSuggestion[]>([]);
  const [relatedSuggestions, setRelatedSuggestions] = useState<SkillSuggestion[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const acRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/skills")
      .then((res) => res.json())
      .then(setSkills);
  }, []);

  // Fetch suggestions when skills change
  useEffect(() => {
    fetch("/api/skills?action=suggestions")
      .then((res) => res.json())
      .then((data) => {
        setTrendingSuggestions(data.trending || []);
        setRelatedSuggestions(data.related || []);
      })
      .catch(() => {});
  }, [skills]);

  // Autocomplete filter
  useEffect(() => {
    if (!name.trim()) {
      setAutocomplete([]);
      return;
    }
    const q = name.toLowerCase();
    const existingSet = new Set(skills.map((s) => s.name.toLowerCase()));
    const matches = SKILL_NAMES
      .filter((s) => s.toLowerCase().includes(q) && !existingSet.has(s.toLowerCase()))
      .slice(0, 6);
    setAutocomplete(matches);
  }, [name, skills]);

  // Close autocomplete on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (acRef.current && !acRef.current.contains(e.target as Node) &&
          inputRef.current && !inputRef.current.contains(e.target as Node)) {
        setShowAutocomplete(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const atLimit = skills.length >= MAX_SKILLS;

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || atLimit) return;
    const cat = category.trim() || SKILL_CATEGORIES[name.trim()] || "";
    const res = await fetch("/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), category: cat, level }),
    });
    const skill = await res.json();
    setSkills([...skills, skill]);
    setName("");
    setCategory("");
    setLevel("beginner");
    setShowAutocomplete(false);
  }

  async function handleAddSuggestion(suggestion: SkillSuggestion) {
    if (atLimit) return;
    const res = await fetch("/api/skills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: suggestion.name, category: suggestion.category, level: "beginner" }),
    });
    const skill = await res.json();
    setSkills([...skills, skill]);
  }

  function selectAutocomplete(skillName: string) {
    setName(skillName);
    setCategory(SKILL_CATEGORIES[skillName] || "");
    setShowAutocomplete(false);
    inputRef.current?.focus();
  }

  async function handleRemove(id: string) {
    await fetch(`/api/skills?id=${id}`, { method: "DELETE" });
    setSkills(skills.filter((s) => s.id !== id));
  }

  const grouped = skills.reduce<Record<string, Skill[]>>((acc, skill) => {
    const cat = skill.category || "Uncategorized";
    (acc[cat] = acc[cat] || []).push(skill);
    return acc;
  }, {});

  const existingNames = new Set(skills.map((s) => s.name.toLowerCase()));
  const filteredTrending = trendingSuggestions.filter((s) => !existingNames.has(s.name.toLowerCase()));
  const filteredRelated = relatedSuggestions.filter((s) => !existingNames.has(s.name.toLowerCase()));

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <h1 className="text-3xl font-bold">🎯 Skills Matrix</h1>
        <span className={`text-sm font-medium px-3 py-1 rounded-full ${
          atLimit
            ? "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400"
            : "bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
        }`}>
          {skills.length} / {MAX_SKILLS}
        </span>
      </div>
      <p className="text-slate-500 dark:text-slate-400 mb-6">
        Track your skills and proficiency levels. {atLimit ? "Maximum reached!" : "Start typing to see suggestions."}
      </p>

      {/* Add skill form */}
      <form
        onSubmit={handleAdd}
        className="flex flex-wrap gap-3 mb-6 p-4 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50"
      >
        <div className="relative flex-1 min-w-[200px]">
          <input
            ref={inputRef}
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setShowAutocomplete(true); }}
            onFocus={() => setShowAutocomplete(true)}
            placeholder={atLimit ? "Max skills reached" : "Start typing a skill..."}
            disabled={atLimit}
            className="w-full rounded-lg px-3 py-2 outline-none bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-violet-500 focus:border-transparent disabled:opacity-50"
            autoComplete="off"
          />
          {showAutocomplete && autocomplete.length > 0 && (
            <div ref={acRef} className="absolute z-40 top-full left-0 right-0 mt-1 rounded-lg overflow-hidden shadow-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800">
              {autocomplete.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => selectAutocomplete(s)}
                  className="w-full text-left px-3 py-2 text-sm hover:bg-violet-50 dark:hover:bg-violet-500/10 transition-colors flex justify-between items-center"
                >
                  <span className="font-medium">{s}</span>
                  <span className="text-xs text-slate-400">{SKILL_CATEGORIES[s]}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <input
          type="text"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Category"
          disabled={atLimit}
          className="rounded-lg px-3 py-2 outline-none bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-violet-500 focus:border-transparent disabled:opacity-50 w-[140px]"
        />
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value as Skill["level"])}
          disabled={atLimit}
          className="rounded-lg px-3 py-2 outline-none bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-600 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-violet-500 focus:border-transparent disabled:opacity-50"
        >
          {LEVELS.map((l) => (
            <option key={l} value={l}>
              {l.charAt(0).toUpperCase() + l.slice(1)}
            </option>
          ))}
        </select>
        <button
          type="submit"
          disabled={atLimit || !name.trim()}
          className="px-5 py-2 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white rounded-lg font-medium transition-all hover:scale-105 shadow-md shadow-violet-500/25 disabled:opacity-50 disabled:hover:scale-100"
        >
          + Add
        </button>
      </form>

      {/* Trending suggestions */}
      {!atLimit && filteredTrending.length > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-500/10 dark:to-amber-500/10 border border-orange-200 dark:border-orange-500/20">
          <h3 className="text-sm font-semibold mb-2 text-orange-700 dark:text-orange-400">🔥 Trending Skills</h3>
          <div className="flex flex-wrap gap-2">
            {filteredTrending.map((s) => (
              <button
                key={s.name}
                onClick={() => handleAddSuggestion(s)}
                className="text-sm px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-orange-200 dark:border-orange-500/30 text-orange-700 dark:text-orange-300 hover:bg-orange-100 dark:hover:bg-orange-500/20 transition-all hover:scale-105"
              >
                + {s.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Related suggestions */}
      {!atLimit && filteredRelated.length > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-500/10 dark:to-indigo-500/10 border border-violet-200 dark:border-violet-500/20">
          <h3 className="text-sm font-semibold mb-2 text-violet-700 dark:text-violet-400">💡 Suggested for You</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Based on your current skills</p>
          <div className="flex flex-wrap gap-2">
            {filteredRelated.map((s) => (
              <button
                key={s.name}
                onClick={() => handleAddSuggestion(s)}
                className="text-sm px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-violet-200 dark:border-violet-500/30 text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-500/20 transition-all hover:scale-105"
              >
                + {s.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Skills grid */}
      {Object.keys(grouped).length === 0 ? (
        <div className="text-center py-12 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50">
          <p className="text-4xl mb-3">🎯</p>
          <p className="text-slate-500 dark:text-slate-400">No skills added yet. Start typing or click a suggestion above.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(grouped).map(([cat, catSkills]) => (
            <div key={cat}>
              <h2 className="text-lg font-semibold mb-3 text-slate-500 dark:text-slate-400">
                {cat}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {catSkills.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-4 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 flex justify-between items-start transition-all hover:scale-[1.02] hover:shadow-md"
                  >
                    <div>
                      <p className="font-medium">{skill.name}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${levelColor(skill.level)}`}>
                        {skill.level}
                      </span>
                    </div>
                    <button
                      onClick={() => handleRemove(skill.id)}
                      className="text-sm text-red-400 opacity-40 hover:opacity-100 transition-opacity"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function levelColor(level: string): string {
  switch (level) {
    case "beginner": return "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400";
    case "intermediate": return "bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400";
    case "advanced": return "bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400";
    case "expert": return "bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-400";
    default: return "bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-400";
  }
}
