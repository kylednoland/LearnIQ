import fs from "fs";
import path from "path";
import type { Profile, Skill } from "./types";

const DATA_DIR = path.join(process.cwd(), "data");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJson<T>(filename: string, fallback: T): T {
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) return fallback;
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as T;
}

function writeJson<T>(filename: string, data: T): void {
  ensureDataDir();
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

const DEFAULT_PROFILE: Profile = {
  id: "default",
  name: "",
  role: "",
  availableAsMentor: false,
  openToNetworking: false,
};

export function getProfile(): Profile {
  return readJson<Profile>("profile.json", DEFAULT_PROFILE);
}

export function updateProfile(updates: Partial<Profile>): Profile {
  const current = getProfile();
  const updated = { ...current, ...updates, id: current.id };
  writeJson("profile.json", updated);
  return updated;
}

export function listSkills(): Skill[] {
  return readJson<Skill[]>("skills.json", []);
}

export function addSkill(skill: Omit<Skill, "id">): Skill {
  const skills = listSkills();
  const newSkill: Skill = {
    ...skill,
    id: `skill-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  };
  skills.push(newSkill);
  writeJson("skills.json", skills);
  return newSkill;
}

export function removeSkill(id: string): boolean {
  const skills = listSkills();
  const filtered = skills.filter((s) => s.id !== id);
  if (filtered.length === skills.length) return false;
  writeJson("skills.json", filtered);
  return true;
}
