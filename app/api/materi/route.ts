import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const materiList = await prisma.materi.findMany({
      select: {
        id: true,
        title: true,
        tasks: {
          select: {
            id: true,
            title: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(materiList);
  } catch (error) {
    console.error("Error fetching materi:", error);
    return NextResponse.json(
      { error: "Failed to fetch materi" },
      { status: 500 }
    );
  }
}
