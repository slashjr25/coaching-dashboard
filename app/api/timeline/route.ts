import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const year = searchParams.get("year");

    const whereClause = year ? { year: parseInt(year) } : {};

    const timelineItems = await prisma.timelineItem.findMany({
      where: whereClause,
      orderBy: [
        {
          week: "asc",
        },
      ],
    });

    return NextResponse.json(timelineItems);
  } catch (_error) {
    return NextResponse.json(
      { error: "Failed to fetch timeline items" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (
      !session ||
      (session.user.role !== "SUPER_COACH" &&
        session.user.role !== "MASTER_COACH")
    ) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { year, month, week, items } = body;

    if (!year || !month || !week || !items) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const timelineItem = await prisma.timelineItem.upsert({
      where: {
        year_month_week: {
          year: parseInt(year),
          month,
          week: parseInt(week),
        },
      },
      update: {
        items,
      },
      create: {
        year: parseInt(year),
        month,
        week: parseInt(week),
        items,
      },
    });

    return NextResponse.json(timelineItem);
  } catch (_error) {
    return NextResponse.json(
      { error: "Failed to create timeline item" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (
      !session ||
      (session.user.role !== "SUPER_COACH" &&
        session.user.role !== "MASTER_COACH")
    ) {
      return NextResponse.json({ message: "Forbidden" }, { status: 403 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    await prisma.timelineItem.delete({
      where: {
        id,
      },
    });

    return NextResponse.json({ message: "Timeline item deleted" });
  } catch (_error) {
    return NextResponse.json(
      { error: "Failed to delete timeline item" },
      { status: 500 }
    );
  }
}
