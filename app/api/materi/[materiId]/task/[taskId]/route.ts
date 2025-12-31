import { NextResponse, NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

// PATCH: Update a Task
export async function PATCH(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{ materiId: string; taskId: string }>;
  }
) {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { materiId, taskId } = await params;
    const body = await req.json();
    const { title, content } = body;

    if (!title || !content) {
      return NextResponse.json(
        { message: "Title and content are required" },
        { status: 400 }
      );
    }

    // Check Task Existence & Ownership logic
    const task = await prisma.task.findUnique({
      where: { id: taskId },
      include: { materi: true },
    });

    if (!task) {
      return NextResponse.json({ message: "Task not found" }, { status: 404 });
    }

    // Verify consistency regarding materiId (optional but good sanity check)
    if (task.materiId !== materiId) {
      return NextResponse.json(
        { message: "Task does not belong to the specified materi" },
        { status: 400 }
      );
    }

    const isSuperCoach = session.user.role === "SUPER_COACH";
    const isAuthor =
      session.user.role === "MASTER_COACH" &&
      task.materi.authorId === session.user.id;

    if (!isSuperCoach && !isAuthor) {
      return NextResponse.json(
        {
          message:
            "Forbidden: You must be a Super Coach or the Materi Author to edit this task.",
        },
        { status: 403 }
      );
    }

    const updatedTask = await prisma.task.update({
      where: { id: taskId },
      data: {
        title,
        content,
      },
    });

    return NextResponse.json(updatedTask, { status: 200 });
  } catch (error) {
    console.error("Error updating task:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// DELETE: Delete a Task
export async function DELETE(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{ materiId: string; taskId: string }>;
  }
) {
  try {
    const session = await auth.api.getSession({ headers: req.headers });
    if (!session) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { materiId, taskId } = await params;

    const task = await prisma.task.findUnique({
      where: { id: taskId },
      include: { materi: true },
    });

    if (!task) {
      return NextResponse.json({ message: "Task not found" }, { status: 404 });
    }

    if (task.materiId !== materiId) {
      return NextResponse.json(
        { message: "Task does not belong to the specified materi" },
        { status: 400 }
      );
    }

    const isSuperCoach = session.user.role === "SUPER_COACH";
    const isAuthor =
      session.user.role === "MASTER_COACH" &&
      task.materi.authorId === session.user.id;

    if (!isSuperCoach && !isAuthor) {
      return NextResponse.json(
        {
          message:
            "Forbidden: You must be a Super Coach or the Materi Author to delete this task.",
        },
        { status: 403 }
      );
    }

    await prisma.task.delete({
      where: { id: taskId },
    });

    return NextResponse.json(
      { message: "Task deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting task:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
