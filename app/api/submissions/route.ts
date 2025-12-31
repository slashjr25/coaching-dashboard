import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const materiId = searchParams.get("materiId");
    const taskId = searchParams.get("taskId");
    const sortBy = searchParams.get("sortBy") || "newest";

    const userRole = session.user.role;
    const userId = session.user.id;

    // Build where clause
    const where: any = {
      status: "APPROVED",
    };

    if (userRole === "SUPER_COACH") {
      if (materiId || taskId) {
        where.task = {};
        if (materiId) where.task.materiId = materiId;
        if (taskId) where.task.id = taskId;
      }
    } else if (userRole === "MASTER_COACH") {
      // Authors can see all approved submissions for their materials
      where.task = {
        materi: { authorId: userId },
      };
      if (materiId) where.task.materiId = materiId;
      if (taskId) where.task.id = taskId;
    } else if (userRole === "COACH") {
      // Assigned coaches can only see approved STUDENT level tasks for their assigned materials
      const assignments = await prisma.materiCoach.findMany({
        where: { coachId: userId },
        select: { materiId: true },
      });
      const assignedMateriIds = assignments.map((a) => a.materiId);

      where.task = {
        level: "STUDENT",
        materiId: { in: assignedMateriIds },
      };
      if (materiId && assignedMateriIds.includes(materiId)) {
        where.task.materiId = materiId;
      }
      if (taskId) where.task.id = taskId;
    } else {
      // Regular users or others shouldn't see the global list (not defined in implementation plan but good practice)
      return NextResponse.json([]);
    }

    // Build orderBy clause
    let orderBy: object = { submittedAt: "desc" };
    if (sortBy === "highest") {
      orderBy = [
        { scorePemahaman: "desc" },
        { scoreSikap: "desc" },
        { scoreProblemSolving: "desc" },
      ];
    } else if (sortBy === "lowest") {
      orderBy = [
        { scorePemahaman: "asc" },
        { scoreSikap: "asc" },
        { scoreProblemSolving: "asc" },
      ];
    }

    const submissions = await prisma.submission.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        task: {
          select: {
            id: true,
            title: true,
            materi: {
              select: {
                id: true,
                title: true,
                authorId: true,
              },
            },
          },
        },
        approvedBy: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy,
    });

    return NextResponse.json(submissions);
  } catch (error) {
    console.error("Error fetching submissions:", error);
    return NextResponse.json(
      { error: "Failed to fetch submissions" },
      { status: 500 }
    );
  }
}
