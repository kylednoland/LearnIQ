import { NextResponse } from "next/server";
import { getTrendingTopics } from "@/lib/catalog";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const days = parseInt(searchParams.get("days") || "30", 10);
  const topics = await getTrendingTopics(days);
  return NextResponse.json(topics);
}
