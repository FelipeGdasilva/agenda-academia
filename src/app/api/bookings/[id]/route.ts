import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export async function PATCH(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const bookingId = Number(id);

    if (!bookingId || isNaN(bookingId)) {
      return NextResponse.json(
        { error: "ID do bookings invalido." },
        { status: 400 },
      );
    }
    const booking = await prisma.bookings.findUnique({
      where: { id: bookingId },
    });

    if (!booking) {
      return NextResponse.json(
        { error: "booking não encontrado" },
        { status: 404 },
      );
    }

    if (booking.status === "CANCELLED") {
      return NextResponse.json(
        { error: "Esta reserva já foi cancelada anteriormente." },
        { status: 400 },
      );
    }
    const bookingAtualizado = await prisma.bookings.update({
      where: { id: bookingId },
      data: {
        status: "CANCELLED",
      },
      include: {
        students: true,
        sessions: true,
      },
    });
    return NextResponse.json(bookingAtualizado, { status: 200 });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Erro ao cancelar booking" },
      { status: 500 },
    );
  }
}
