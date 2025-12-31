import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

// GET: List all users with COACH role (for assignment dropdown)
export async function GET() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Only Master Coach and Super Coach can view coach list
    if (
      session.user.role !== "MASTER_COACH" &&
      session.user.role !== "SUPER_COACH"
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const coaches = await prisma.user.findMany({
      where: {
        role: "COACH",
      },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
      },
      orderBy: {
        name: "asc",
      },
    });

    return NextResponse.json(coaches);
  } catch (error) {
    console.error("Error fetching coaches:", error);
    return NextResponse.json(
      { error: "Failed to fetch coaches" },
      { status: 500 }
    );
  }
}
