import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const sessionsId = Number(id);
    const sessions = await prisma.sessions.findUnique({
      where: { id: sessionsId },
    });
    if (!sessions) {
      return NextResponse.json(
        { error: "sessions não encontrado" },
        { status: 404 },
      );
    }
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao buscar sessions" },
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
    const sessionsId = Number(id);
    const body = await request.json();
    const { modality, duration, max_capacity } = body;
    const sessionsAtualizado = await prisma.sessions.update({
      where: { id: sessionsId },
      data: { modality, duration, max_capacity },
    });
    return NextResponse.json(sessionsAtualizado, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao atualizar sessions" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const sessionsId = Number(id);
    await prisma.sessions.delete({ where: { id: sessionsId } });

    return NextResponse.json(
      { error: "sessions deletado com sucesso" },
      { status: 200 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao deletar sessions" },
      { status: 500 },
    );
  }
}
