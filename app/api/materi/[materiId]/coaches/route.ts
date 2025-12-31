import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";

// GET: List all coaches assigned to this materi
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ materiId: string }> }
) {
  try {
    const { materiId } = await params;

    const assignments = await prisma.materiCoach.findMany({
      where: { materiId },
      include: {
        coach: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
            role: true,
          },
        },
      },
      orderBy: {
        assignedAt: "desc",
      },
    });

    return NextResponse.json(assignments);
  } catch (error) {
    console.error("Error fetching coach assignments:", error);
    return NextResponse.json(
      { error: "Failed to fetch coach assignments" },
      { status: 500 }
    );
  }
}

// POST: Assign a coach to this materi
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ materiId: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { materiId } = await params;
    const body = await request.json();
    const { coachId } = body;

    if (!coachId) {
      return NextResponse.json(
        { error: "Coach ID is required" },
        { status: 400 }
      );
    }

    // Check if materi exists
    const materi = await prisma.materi.findUnique({
      where: { id: materiId },
      select: { authorId: true },
    });

    if (!materi) {
      return NextResponse.json({ error: "Materi not found" }, { status: 404 });
    }

    // Only author (Master Coach) or Super Coach can assign coaches
    const isAuthor = materi.authorId === session.user.id;
    const isSuperCoach = session.user.role === "SUPER_COACH";

    if (!isAuthor && !isSuperCoach) {
      return NextResponse.json(
        { error: "Only materi author or Super Coach can assign coaches" },
        { status: 403 }
      );
    }

    // Check if the user to be assigned exists and is a COACH
    const coachUser = await prisma.user.findUnique({
      where: { id: coachId },
      select: { id: true, role: true, name: true },
    });

    if (!coachUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (coachUser.role !== "COACH") {
      return NextResponse.json(
        { error: "Only users with COACH role can be assigned as coach" },
        { status: 400 }
      );
    }

    // Check if already assigned
    const existingAssignment = await prisma.materiCoach.findUnique({
      where: {
        materiId_coachId: {
          materiId,
          coachId,
        },
      },
    });

    if (existingAssignment) {
      return NextResponse.json(
        { error: "This coach is already assigned to this materi" },
        { status: 400 }
      );
    }

    // Create assignment
    const assignment = await prisma.materiCoach.create({
      data: {
        materiId,
        coachId,
        assignedBy: session.user.id,
      },
      include: {
        coach: {
          select: {
            id: true,
            name: true,
            email: true,
            image: true,
          },
        },
      },
    });

    return NextResponse.json(assignment, { status: 201 });
  } catch (error) {
    console.error("Error assigning coach:", error);
    return NextResponse.json(
      {
        error: "Failed to assign coach",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// DELETE: Remove a coach from this materi
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ materiId: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: request.headers });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { materiId } = await params;
    const { searchParams } = new URL(request.url);
    const coachId = searchParams.get("coachId");

    if (!coachId) {
      return NextResponse.json(
        { error: "Coach ID is required" },
        { status: 400 }
      );
    }

    // Check if materi exists
    const materi = await prisma.materi.findUnique({
      where: { id: materiId },
      select: { authorId: true },
    });

    if (!materi) {
      return NextResponse.json({ error: "Materi not found" }, { status: 404 });
    }

    // Only author (Master Coach) or Super Coach can remove coaches
    const isAuthor = materi.authorId === session.user.id;
    const isSuperCoach = session.user.role === "SUPER_COACH";

    if (!isAuthor && !isSuperCoach) {
      return NextResponse.json(
        { error: "Only materi author or Super Coach can remove coaches" },
        { status: 403 }
      );
    }

    // Delete assignment
    await prisma.materiCoach.delete({
      where: {
        materiId_coachId: {
          materiId,
          coachId,
        },
      },
    });

    return NextResponse.json({ message: "Coach removed successfully" });
  } catch (error) {
    console.error("Error removing coach:", error);
    return NextResponse.json(
      { error: "Failed to remove coach" },
      { status: 500 }
    );
  }
}
