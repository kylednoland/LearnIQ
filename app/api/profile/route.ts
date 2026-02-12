import { NextResponse } from "next/server";
import { getProfile, updateProfile } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getProfile());
}

export async function PUT(request: Request) {
  const body = await request.json();
  const updated = updateProfile(body);
  return NextResponse.json(updated);
}
