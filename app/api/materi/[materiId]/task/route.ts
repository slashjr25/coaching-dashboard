import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function POST(
  req: Request,
  {
    params,
  }: {
    params: Promise<{ materiId: string }>;
  }
) {
  // 1. Session check
  const session = await auth.api.getSession({ headers: req.headers });

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  if (
    session.user.role !== "MASTER_COACH" &&
    session.user.role !== "SUPER_COACH"
  ) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const { materiId } = await params;

  // 2. Get materi and verify ownership
  const materi = await prisma.materi.findUnique({
    where: { id: materiId },
  });

  if (!materi) {
    return NextResponse.json({ message: "Materi not found" }, { status: 404 });
  }

  // 3. Check if user is the author (skip for SUPER_COACH - they can manage all materi)
  const isSuperCoach = session.user.role === "SUPER_COACH";
  if (!isSuperCoach && materi.authorId !== session.user.id) {
    return NextResponse.json(
      { message: "You are not the author of this materi" },
      { status: 403 }
    );
  }

  // 4. Parse request body
  const body = await req.json();
  const { title, content, level = "STUDENT" } = body;

  if (!title || !content) {
    return NextResponse.json(
      { message: "Title and content are required" },
      { status: 400 }
    );
  }

  // Validate level
  const validLevels = ["STUDENT", "COACH", "MASTER_COACH"];
  if (!validLevels.includes(level)) {
    return NextResponse.json(
      { message: "Invalid level. Must be STUDENT, COACH, or MASTER_COACH" },
      { status: 400 }
    );
  }

  // Master Coach cannot create MASTER_COACH level tasks (only Super Coach can)
  if (session.user.role === "MASTER_COACH" && level === "MASTER_COACH") {
    return NextResponse.json(
      {
        message:
          "Master Coach tidak dapat membuat tugas level Master Coach. Hanya Super Coach yang bisa.",
      },
      { status: 403 }
    );
  }

  // 5. Create task with level
  try {
    const task = await prisma.task.create({
      data: {
        title,
        content,
        level,
        materiId,
      },
    });

    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    console.error("Error creating task:", error);
    return NextResponse.json(
      {
        message: "Gagal membuat tugas",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
