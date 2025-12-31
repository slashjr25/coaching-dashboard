import CardMateri from "@/components/ui/card-materi";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { BookOpen, Plus } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  // Get current user session
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  async function getAllMateri() {
    return prisma.materi.findMany({
      include: {
        author: {
          select: {
            name: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  }

  const materiList = await getAllMateri();

  return (
    // Background: Cloud Grey (#F1F5F9) - Lembut di mata
    <div className="min-h-screen text-ink p-6 md:p-10 selection:bg-blue/20">
      {/* --- HEADER SECTION --- */}
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            {/* Title: Deep Ink (#0F172A) */}
            <h1 className="text-3xl font-bold tracking-tight text-ink flex items-center gap-3 font-sans">
              <div className="p-2 bg-blue rounded-lg">
                <BookOpen className="w-6 h-6 text-crystal" />
              </div>
              Library Materi
            </h1>
            {/* Subtitle: Shadow Grey (#475569) */}
            <p className="text-shadow mt-2 text-sm md:text-base">
              Akses semua materi pembelajaran dalam satu tempat.
            </p>
          </div>

          {(session?.user?.role === "MASTER_COACH" ||
            session?.user?.role === "SUPER_COACH") && (
            <Link
              href="/dashboard/create-materi"
              className="flex items-center justify-center gap-2 bg-blue hover:bg-navy text-crystal px-5 py-2.5 rounded-xl font-medium transition-all shadow-md shadow-blue/20 active:scale-95 w-fit"
            >
              <Plus className="w-5 h-5" />
              Buat Materi Baru
            </Link>
          )}
        </div>
      </div>

      {/* --- CONTENT GRID --- */}
      <div className="max-w-7xl mx-auto">
        {materiList.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {materiList.map((materi) => (
              <div key={materi.id} className="group">
                <CardMateri
                  id={materi.id}
                  judul={materi.title}
                  deskripsi={materi.description}
                  kategori={materi.category}
                  pembuat={materi.author.name}
                  authorId={materi.authorId}
                  currentUserId={session?.user?.id ?? undefined}
                  currentUserRole={session?.user?.role ?? undefined}
                />
              </div>
            ))}
          </div>
        ) : (
          /* --- EMPTY STATE --- */
          <div className="flex flex-col items-center justify-center py-24 bg-crystal rounded-3xl border border-pearl shadow-sm">
            <div className="bg-gray p-5 rounded-full mb-5">
              <BookOpen className="w-10 h-10 text-slate" />
            </div>
            <h3 className="text-xl font-semibold text-ink">Belum ada konten</h3>
            <p className="text-ash text-sm mt-2 text-center max-w-xs">
              Materi yang Anda tambahkan akan tersusun rapi di halaman ini.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
