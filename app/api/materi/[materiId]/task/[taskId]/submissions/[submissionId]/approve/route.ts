import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function POST(
  req: Request,
  {
    params,
  }: {
    params: Promise<{
      materiId: string;
      taskId: string;
      submissionId: string;
    }>;
  }
) {
  // 1. Session
  const session = await auth.api.getSession({ headers: req.headers });

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  if (
    session.user.role !== "COACH" &&
    session.user.role !== "MASTER_COACH" &&
    session.user.role !== "SUPER_COACH"
  ) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const { materiId, taskId, submissionId } = await params;

  // 2. Fetch submission first to check task level
  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
    include: { task: true },
  });

  if (
    !submission ||
    submission.taskId !== taskId ||
    submission.task.materiId !== materiId
  ) {
    return NextResponse.json(
      { message: "Submission not found" },
      { status: 404 }
    );
  }

  const materi = await prisma.materi.findUnique({
    where: { id: materiId },
  });

  if (!materi) {
    return NextResponse.json({ message: "Materi not found" }, { status: 404 });
  }

  // 3. Tiered Permission Check
  const userRole = session.user.role;
  const userId = session.user.id;
  const taskLevel = submission.task.level;
  const isSuperCoach = userRole === "SUPER_COACH";
  const isAuthor = materi.authorId === userId;

  let canApprove = false;

  if (isSuperCoach) {
    canApprove = true;
  } else if (userRole === "MASTER_COACH" && isAuthor) {
    // Master Coach can approve STUDENT and COACH level tasks
    if (taskLevel === "STUDENT" || taskLevel === "COACH") {
      canApprove = true;
    }
  } else if (userRole === "COACH") {
    // Assigned Coach can ONLY approve STUDENT level tasks
    if (taskLevel === "STUDENT") {
      const isAssigned = await prisma.materiCoach.findFirst({
        where: { materiId, coachId: userId },
      });
      if (isAssigned) canApprove = true;
    }
  }

  if (!canApprove) {
    return NextResponse.json(
      {
        message: "You do not have permission to approve this submission level",
      },
      { status: 403 }
    );
  }

  // 5. Tidak boleh approve kerjaan sendiri
  if (submission.userId === session.user.id) {
    return NextResponse.json(
      { message: "You cannot approve your own submission" },
      { status: 400 }
    );
  }

  if (submission.status === "APPROVED") {
    return NextResponse.json(
      { message: "Submission already approved" },
      { status: 400 }
    );
  }

  const body = await req.json();
  const { pemahaman, sikap, problemSolving } = body;

  if (
    typeof pemahaman !== "number" ||
    typeof sikap !== "number" ||
    typeof problemSolving !== "number"
  ) {
    return NextResponse.json(
      {
        message:
          "All grading aspects (pemahaman, sikap, problemSolving) are required and must be numbers",
      },
      { status: 400 }
    );
  }

  // 6. Approve
  await prisma.submission.update({
    where: { id: submissionId },
    data: {
      status: "APPROVED",
      approvedById: session.user.id,
      scorePemahaman: pemahaman,
      scoreSikap: sikap,
      scoreProblemSolving: problemSolving,
    },
  });

  return NextResponse.json({ message: "Submission approved successfully" });
}
