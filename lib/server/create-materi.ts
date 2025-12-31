"use server";

import { PrismaPg } from "@prisma/adapter-pg";
import { auth } from "../auth";
import { PrismaClient } from "../generated/prisma/client";
import { headers } from "next/headers";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({ adapter });

export async function createMateri(formData: {
  title: string;
  description: string;
  category: string;
}) {
  try {
    const headersList = await headers();

    const session = await auth.api.getSession({
      headers: headersList,
    });

    if (!session?.user) {
      throw new Error("Anda harus login terlebih dahulu");
    }

    if (
      session.user.role !== "MASTER_COACH" &&
      session.user.role !== "SUPER_COACH"
    ) {
      throw new Error(
        "Hanya SUPER COACH dan MASTER COACH yang dapat membuat materi"
      );
    }

    const { title, description, category } = formData;

    if (!title?.trim() || !description?.trim() || !category?.trim()) {
      throw new Error("Invalid input: Semua field harus diisi");
    }

    const materi = await prisma.materi.create({
      data: {
        title: title.trim(),
        description: description.trim(),
        category,
        authorId: session.user.id,
      },
    });

    console.log("✅ Materi created successfully:", materi.id);

    return {
      success: true,
      data: materi,
    };
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }

    throw new Error("Terjadi kesalahan saat membuat materi");
  }
}

export async function getCurrentUser() {
  const headersList = await headers();
  const session = await auth.api.getSession({
    headers: headersList,
  });

  return session?.user || null;
}

export async function isUserCoach() {
  const user = await getCurrentUser();
  return user?.role === "MASTER_COACH";
}
