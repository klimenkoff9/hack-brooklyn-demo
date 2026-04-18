import { NextResponse } from "next/server";

// super-simple in-memory "database" for now
let tasks: string[] = [];

export async function GET() {
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const body = await req.json();
  tasks.push(body.title);
  return NextResponse.json({ ok: true });
}
