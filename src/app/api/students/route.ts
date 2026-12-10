import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export async function GET() {
  try {
    const students = await prisma.students.findMany();
    return NextResponse.json(students, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao buscar students" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone } = body;
    const newStudents = await prisma.students.create({
      data: { name, email, phone },
    });

    return NextResponse.json(newStudents, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao cria students" },
      { status: 500 },
    );
  }
}
