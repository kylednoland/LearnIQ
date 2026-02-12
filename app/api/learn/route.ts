import { NextResponse } from "next/server";
import { searchModules } from "@/lib/catalog";
import { listSkills, getProfile } from "@/lib/store";

export async function GET() {
  const skills = listSkills();
  const profile = getProfile();
  const keywords = [
    ...skills.map((s) => s.name),
    ...(profile.role ? [profile.role] : []),
  ];

  if (keywords.length === 0) {
    return NextResponse.json(
      { error: "Add skills or set a role first to generate a learning path." },
      { status: 400 }
    );
  }

  const path = await searchModules(keywords);
  return NextResponse.json(path);
}
