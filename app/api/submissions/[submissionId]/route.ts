import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  request: NextRequest,
  {
    params,
  }: { params: Promise<{ submissionId: string }> | { submissionId: string } }
) {
  try {
    // Get session
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const resolvedParams = params instanceof Promise ? await params : params;
    const { submissionId } = resolvedParams;

    // Get submission with materi info to check ownership
    const submission = await prisma.submission.findUnique({
      where: { id: submissionId },
      include: {
        task: {
          include: {
            materi: {
              select: {
                authorId: true,
              },
            },
          },
        },
      },
    });

    if (!submission) {
      return NextResponse.json(
        { error: "Submission not found" },
        { status: 404 }
      );
    }

    // Check if user is the author of the materi (Master Coach who created it)
    const isMateriAuthor = submission.task.materi.authorId === session.user.id;

    if (!isMateriAuthor) {
      return NextResponse.json(
        {
          error:
            "Forbidden - Only the materi author can delete this submission",
        },
        { status: 403 }
      );
    }

    // Delete the submission
    await prisma.submission.delete({
      where: { id: submissionId },
    });

    return NextResponse.json(
      { message: "Submission deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting submission:", error);
    return NextResponse.json(
      { error: "Failed to delete submission" },
      { status: 500 }
    );
  }
}
