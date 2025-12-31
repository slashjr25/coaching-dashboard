import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId") || session.user.id; // Allow fetching for other users if needed (e.g. by Master Coach)

    // Security check: if fetching for another user, ensure requester is Master/Super Coach
    if (userId !== session.user.id) {
      if (
        session.user.role !== "MASTER_COACH" &&
        session.user.role !== "SUPER_COACH"
      ) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
      }
    }

    const submissions = await prisma.submission.findMany({
      where: {
        userId: userId,
        status: "APPROVED",
        scorePemahaman: { not: null }, // Only count graded submissions
      },
      select: {
        scorePemahaman: true,
        scoreSikap: true,
        scoreProblemSolving: true,
      },
    });

    if (submissions.length === 0) {
      return NextResponse.json([
        { subject: "Pemahaman", score: 0 },
        { subject: "Sikap", score: 0 },
        { subject: "Problem Solving", score: 0 },
      ]);
    }

    const total = submissions.reduce(
      (acc, curr) => ({
        pemahaman: acc.pemahaman + (curr.scorePemahaman || 0),
        sikap: acc.sikap + (curr.scoreSikap || 0),
        problemSolving: acc.problemSolving + (curr.scoreProblemSolving || 0),
      }),
      { pemahaman: 0, sikap: 0, problemSolving: 0 }
    );

    const count = submissions.length;
    const average = {
      pemahaman: Math.round(total.pemahaman / count),
      sikap: Math.round(total.sikap / count),
      problemSolving: Math.round(total.problemSolving / count),
    };

    const chartData = [
      { subject: "Pemahaman", score: average.pemahaman },
      { subject: "Sikap", score: average.sikap },
      { subject: "Problem Solving", score: average.problemSolving },
    ];

    return NextResponse.json(chartData);
  } catch (error) {
    console.error("Error fetching competency data:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
