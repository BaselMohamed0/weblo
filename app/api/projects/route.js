import { NextResponse } from "next/server";
import { PROJECTS_DATA } from "../../../data/projects";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");

  const projects =
    category && category !== "all"
      ? PROJECTS_DATA.filter((item) => item.category === category)
      : PROJECTS_DATA;

  return NextResponse.json({ projects, total: projects.length });
}
