import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export async function GET() {
  try {
    const bookings = await prisma.bookings.findMany();
    return NextResponse.json(bookings, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao buscar bookings" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const student_id = Number(body.student_id);
    const session_id = Number(body.session_id);
    const newBooking = await prisma.bookings.create({
      data: { session_id, student_id },
    });
    return NextResponse.json(newBooking, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao criar bookings" },
      { status: 500 },
    );
  }
}
