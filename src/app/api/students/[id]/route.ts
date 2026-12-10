import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const studenId = Number(id);
    const students = await prisma.students.findUnique({
      where: { id: studenId },
    });
    if (!students) {
      return NextResponse.json(
        { error: "students não encontrado" },
        { status: 404 },
      );
    }
    return NextResponse.json(students, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao buscar students" },
      { status: 500 },
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const studentId = Number(id);
    const body = await request.json();
    const { name, email, phone } = body;
    const studentesAtualizado = await prisma.students.update({
      where: { id: studentId },
      data: { name, email, phone },
    });
    return NextResponse.json(studentesAtualizado, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao atualizar students" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _resquest: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const studentId = Number(id);
    await prisma.students.delete({ where: { id: studentId } });

    return NextResponse.json(
      { message: "students deletado com sucesso" },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { message: "Erro ao deletar students" },
      { status: 500 },
    );
  }
}
