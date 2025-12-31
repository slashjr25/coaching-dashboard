import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // Get session
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    // Get all tasks with their submission status for the current user
    const allTasks = await prisma.task.findMany({
      include: {
        materi: {
          select: {
            id: true,
            title: true,
            category: true,
            authorId: true,
            author: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
        submissions: {
          where: {
            userId: userId,
          },
          select: {
            id: true,
            status: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Filter tasks that:
    // 1. Have no submission from this user, OR
    // 2. Have a submission with status PENDING (not yet approved)
    // 3. User is NOT the author of the materi
    const pendingTasks = allTasks.filter((task) => {
      // Don't show tasks created by the user (author)
      if (task.materi.authorId === userId) {
        return false;
      }

      // No submission at all
      if (task.submissions.length === 0) {
        return true;
      }
      // Has submission but not approved yet
      const userSubmission = task.submissions[0];
      return userSubmission.status === "PENDING";
    });

    // Transform the data for frontend
    const result = pendingTasks.map((task) => ({
      id: task.id,
      title: task.title,
      content: task.content,
      createdAt: task.createdAt,
      materi: task.materi,
      hasSubmission: task.submissions.length > 0,
      submissionStatus: task.submissions[0]?.status || null,
    }));

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error fetching pending tasks:", error);
    return NextResponse.json(
      { error: "Failed to fetch pending tasks" },
      { status: 500 }
    );
  }
}
