// app/api/materi/[materiId]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@/lib/generated/prisma/client";
import { auth } from "@/lib/auth";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ materiId: string }> | { materiId: string } }
) {
  try {
    // Handle both Next.js 14 and 15
    const resolvedParams = params instanceof Promise ? await params : params;
    const { materiId } = resolvedParams;

    // Validasi ID
    if (!materiId || typeof materiId !== "string") {
      return NextResponse.json({ error: "Invalid materi ID" }, { status: 400 });
    }

    // Fetch materi dengan relasi
    const materi = await prisma.materi.findUnique({
      where: { id: materiId },
      include: {
        author: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        tasks: {
          orderBy: {
            createdAt: "asc",
          },
          select: {
            id: true,
            title: true,
            content: true,
            level: true,
            createdAt: true,
          },
        },
      },
    });

    // Jika tidak ditemukan
    if (!materi) {
      return NextResponse.json({ error: "Materi not found" }, { status: 404 });
    }

    // Return data
    return NextResponse.json(materi, { status: 200 });
  } catch (error) {
    console.error("Error fetching materi:", error);

    return NextResponse.json(
      {
        error: "Internal server error",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// Update materi endpoint
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ materiId: string }> | { materiId: string } }
) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const resolvedParams = params instanceof Promise ? await params : params;
    const { materiId } = resolvedParams;
    const body = await request.json();
    const { title, category, description } = body;

    // Validate input
    if (!title || !category || !description) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Check existing materi
    const existingMateri = await prisma.materi.findUnique({
      where: { id: materiId },
      select: { authorId: true },
    });

    if (!existingMateri) {
      return NextResponse.json({ error: "Materi not found" }, { status: 404 });
    }

    // Authorization check
    const isAuthor = existingMateri.authorId === session.user.id;
    const isSuperCoach = session.user.role === "SUPER_COACH";

    if (!isAuthor && !isSuperCoach) {
      return NextResponse.json(
        { error: "Forbidden - You don't have permission to edit this materi" },
        { status: 403 }
      );
    }

    // Update
    const updatedMateri = await prisma.materi.update({
      where: { id: materiId },
      data: {
        title,
        category,
        description,
      },
    });

    return NextResponse.json(updatedMateri, { status: 200 });
  } catch (error) {
    console.error("Error updating materi:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Optional: DELETE endpoint
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ materiId: string }> | { materiId: string } }
) {
  try {
    // Get session
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const resolvedParams = params instanceof Promise ? await params : params;
    const { materiId } = resolvedParams;

    // Get materi to check ownership
    const materi = await prisma.materi.findUnique({
      where: { id: materiId },
      select: { authorId: true },
    });

    if (!materi) {
      return NextResponse.json({ error: "Materi not found" }, { status: 404 });
    }

    // Check if user is the author (Master Coach) or Super Coach
    const isAuthor = materi.authorId === session.user.id;
    const isSuperCoach = session.user.role === "SUPER_COACH";

    if (!isAuthor && !isSuperCoach) {
      return NextResponse.json(
        {
          error: "Forbidden - You don't have permission to delete this materi",
        },
        { status: 403 }
      );
    }

    await prisma.materi.delete({
      where: { id: materiId },
    });

    return NextResponse.json(
      { message: "Materi deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting materi:", error);
    return NextResponse.json(
      { error: "Failed to delete materi" },
      { status: 500 }
    );
  }
}
