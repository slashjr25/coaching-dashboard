import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function POST(
  req: Request,
  {
    params,
  }: {
    params: Promise<{ materiId: string; taskId: string }>;
  }
) {
  // 1. Session check
  const session = await auth.api.getSession({ headers: req.headers });

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { materiId, taskId } = await params;

  // 2. Verify materi exists
  const materi = await prisma.materi.findUnique({
    where: { id: materiId },
  });

  if (!materi) {
    return NextResponse.json({ message: "Materi not found" }, { status: 404 });
  }

  // 3. Verify task exists and belongs to materi
  const task = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!task || task.materiId !== materiId) {
    return NextResponse.json({ message: "Task not found" }, { status: 404 });
  }

  // Permission Check based on Task Level
  if (task.level === "COACH") {
    // Must be assigned to this materi
    const isAssigned = await prisma.materiCoach.findFirst({
      where: {
        materiId: materiId,
        coachId: session.user.id,
      },
    });

    if (!isAssigned) {
      return NextResponse.json(
        {
          message:
            "You are not assigned to this material. Only assigned coaches can submit this task.",
        },
        { status: 403 }
      );
    }
  } else if (task.level === "MASTER_COACH") {
    // Must be the author
    if (materi.authorId !== session.user.id) {
      return NextResponse.json(
        { message: "Only the author (Master Coach) can perform this task." },
        { status: 403 }
      );
    }
  }

  // 4. Check if user already submitted
  const existingSubmission = await prisma.submission.findFirst({
    where: {
      taskId,
      userId: session.user.id,
    },
  });

  if (existingSubmission) {
    return NextResponse.json(
      {
        message: "You have already submitted this task",
        submission: existingSubmission,
      },
      { status: 400 }
    );
  }

  // 5. Create submission with PENDING status
  const submission = await prisma.submission.create({
    data: {
      taskId,
      userId: session.user.id,
      status: "PENDING",
    },
  });

  return NextResponse.json(submission, { status: 201 });
}

export async function GET(
  req: Request,
  {
    params,
  }: {
    params: Promise<{ materiId: string; taskId: string }>;
  }
) {
  // 1. Session check
  const session = await auth.api.getSession({ headers: req.headers });

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { materiId, taskId } = await params;

  // 2. Verify materi exists and get author
  const materi = await prisma.materi.findUnique({
    where: { id: materiId },
  });

  if (!materi) {
    return NextResponse.json({ message: "Materi not found" }, { status: 404 });
  }

  // 3. Tiered visibility:
  // - Super Coach: Everything.
  // - Master Coach (Author): STUDENT and COACH tasks for their material.
  // - Assigned Coach: STUDENT tasks for their assigned material.
  const isSuperCoach = session.user.role === "SUPER_COACH";
  const isAuthor =
    session.user.role === "MASTER_COACH" && materi.authorId === session.user.id;
  const task = await prisma.task.findUnique({ where: { id: taskId } });

  let canSeeAll = isSuperCoach;

  if (!canSeeAll && isAuthor) {
    // Master Coach author can see all except MASTER_COACH level tasks (which are for them to do)
    if (task?.level !== "MASTER_COACH") canSeeAll = true;
  }

  if (
    !canSeeAll &&
    session.user.role === "COACH" &&
    task?.level === "STUDENT"
  ) {
    // Assigned Coach can see STUDENT tasks
    const isAssigned = await prisma.materiCoach.findFirst({
      where: { materiId, coachId: session.user.id },
    });
    if (isAssigned) canSeeAll = true;
  }

  if (canSeeAll) {
    // Get all submissions for this task
    const submissions = await prisma.submission.findMany({
      where: { taskId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        approvedBy: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: { submittedAt: "desc" },
    });

    return NextResponse.json(submissions);
  } else {
    // Regular user can only see their own submission
    const submission = await prisma.submission.findFirst({
      where: {
        taskId,
        userId: session.user.id,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    return NextResponse.json(submission ? [submission] : []);
  }
}
