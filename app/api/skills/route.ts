import { NextResponse } from "next/server";
import { listSkills, addSkill, removeSkill } from "@/lib/store";
import { getTrendingTopics } from "@/lib/catalog";
import { getRelatedSkills, SKILL_CATALOG } from "@/lib/skills-catalog";
import type { SkillSuggestion } from "@/lib/skills-catalog";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get("action");

  // Return skill suggestions
  if (action === "suggestions") {
    const skills = listSkills();
    const existingNames = skills.map((s) => s.name);
    const related = getRelatedSkills(existingNames);

    let trending: SkillSuggestion[] = [];
    try {
      const trendingTopics = await getTrendingTopics(30);
      const topTrendingNames = trendingTopics.slice(0, 20).map((t) => t.topic.toLowerCase());
      const existingSet = new Set(existingNames.map((n) => n.toLowerCase()));

      trending = SKILL_CATALOG
        .filter((s) => {
          if (existingSet.has(s.name.toLowerCase())) return false;
          const nameLower = s.name.toLowerCase();
          const catLower = s.category.toLowerCase();
          return topTrendingNames.some((t) =>
            nameLower.includes(t) || catLower.includes(t) || t.includes(nameLower.split(" ")[0]?.toLowerCase() || "")
          );
        })
        .slice(0, 5);
    } catch {
      // If catalog API fails, still return related suggestions
    }

    return NextResponse.json({ related, trending });
  }

  return NextResponse.json(listSkills());
}

export async function POST(request: Request) {
  const body = await request.json();
  const skill = addSkill(body);
  return NextResponse.json(skill, { status: 201 });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }
  const removed = removeSkill(id);
  if (!removed) {
    return NextResponse.json({ error: "Skill not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
