import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export async function GET() {
  try {
    const sessions = await prisma.sessions.findMany();
    return NextResponse.json(sessions, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao buscar sessions" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { modality, duration, max_capacity } = body;
    const newSession = await prisma.sessions.create({
      data: { modality, duration, max_capacity },
    });
    return NextResponse.json(newSession, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao criar session" },
      { status: 500 },
    );
  }
}
