import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

// API endpoint for Super Coach to see all students and their pending tasks
export async function GET(request: NextRequest) {
  try {
    // Get session
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Only Super Coach can access this endpoint
    if (session.user.role !== "SUPER_COACH") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Get all students (COACH role - regular students)
    const students = await prisma.user.findMany({
      where: {
        role: {
          in: ["COACH", "MASTER_COACH"],
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        image: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    // Get all tasks
    const allTasks = await prisma.task.findMany({
      include: {
        materi: {
          select: {
            id: true,
            title: true,
            authorId: true,
          },
        },
        submissions: {
          select: {
            userId: true,
            status: true,
          },
        },
      },
    });

    // For each student, find tasks they haven't completed
    const studentsWithPendingTasks = students.map((student) => {
      const pendingTasks = allTasks.filter((task) => {
        // Skip tasks created by this student (they are the author)
        if (task.materi.authorId === student.id) {
          return false;
        }

        // Check if student has an APPROVED submission
        const studentSubmission = task.submissions.find(
          (sub) => sub.userId === student.id
        );

        // Task is pending if no submission or submission is not approved
        return !studentSubmission || studentSubmission.status !== "APPROVED";
      });

      return {
        ...student,
        pendingTasks: pendingTasks.map((task) => ({
          id: task.id,
          title: task.title,
          materiTitle: task.materi.title,
          materiId: task.materi.id,
        })),
        pendingCount: pendingTasks.length,
      };
    });

    // Sort: students with more pending tasks first
    studentsWithPendingTasks.sort((a, b) => b.pendingCount - a.pendingCount);

    return NextResponse.json({
      students: studentsWithPendingTasks,
      totalStudents: students.length,
      studentsWithPending: studentsWithPendingTasks.filter(
        (s) => s.pendingCount > 0
      ).length,
      allCompleted: studentsWithPendingTasks.every((s) => s.pendingCount === 0),
    });
  } catch (error) {
    console.error("Error fetching students pending tasks:", error);
    return NextResponse.json(
      { error: "Failed to fetch students pending tasks" },
      { status: 500 }
    );
  }
}
