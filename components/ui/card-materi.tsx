"use client";

import {
  ArrowUpRight,
  Sparkles,
  Trash2,
  UserCircle2,
  Edit,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface CardProps {
  id: string;
  kategori: string;
  judul: string;
  deskripsi: string;
  pembuat: string;
  authorId: string;
  currentUserId?: string;
  currentUserRole?: string;
}

export default function CardMateri({
  id,
  kategori,
  judul,
  deskripsi,
  pembuat,
  authorId,
  currentUserId,
  currentUserRole,
}: CardProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  // Check if user can delete: author (Master Coach) or Super Coach
  const isAuthor = currentUserId === authorId;
  const isSuperCoach = currentUserRole === "SUPER_COACH";
  const canDelete = isAuthor || isSuperCoach;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/materi/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        router.refresh();
      } else {
        const data = await response.json();
        alert(data.error || "Gagal menghapus materi");
      }
    } catch (error) {
      console.error("Error deleting materi:", error);
      alert("Terjadi kesalahan saat menghapus materi");
    } finally {
      setIsDeleting(false);
      setShowConfirmDialog(false);
    }
  };

  return (
    <>
      <main className="group relative flex flex-col justify-between w-full max-w-sm bg-crystal rounded-2xl p-6 border border-pearl shadow-sm transition-all duration-300 hover:shadow-lg hover:border-blue hover:-translate-y-1">
        <div className="absolute top-0 left-6 right-6 h-1 bg-blue rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Action buttons - only visible for author or super coach */}
        {canDelete && (
          <div className="absolute top-5 right-14 flex gap-2 z-10">
            <Link
              href={`/dashboard/materi/${id}/edit`}
              className="p-2 rounded-full bg-blue/10 text-blue opacity-0 group-hover:opacity-100 hover:bg-blue/20 transition-all duration-300 hover:scale-110 flex items-center justify-center"
              title="Edit materi"
            >
              <Edit className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setShowConfirmDialog(true)}
              disabled={isDeleting}
              className="p-2 rounded-full bg-orange/10 text-orange opacity-0 group-hover:opacity-100 hover:bg-orange/20 transition-all duration-300 hover:scale-110"
              title="Hapus materi"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}

        <div>
          <div className="flex items-center justify-between mb-4">
            <span className="px-3 py-1 text-xs font-bold tracking-wide text-blue uppercase bg-blue/10 rounded-md">
              {kategori}
            </span>
            <Sparkles className="w-5 h-5 text-yellow opacity-50 group-hover:opacity-100 transition-opacity" />
          </div>

          <h3 className="text-2xl font-bold text-ink leading-tight mb-3 group-hover:text-navy transition-colors">
            {judul}
          </h3>
          <p className="text-sm text-ash leading-relaxed mb-6">{deskripsi}</p>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-pearl">
          <div className="flex items-center gap-2">
            <UserCircle2 className="w-8 h-8 text-slate" />
            <div className="flex flex-col">
              <span className="text-xs text-slate font-medium">
                Master Coach
              </span>
              <span className="text-sm font-semibold text-charcoal">
                {pembuat}
              </span>
            </div>
          </div>

          <Link href={`/dashboard/materi/${id}`}>
            <button className="flex items-center justify-center w-10 h-10 rounded-full bg-gray text-ink group-hover:bg-blue group-hover:text-crystal transition-all duration-300 hover:cursor-pointer">
              <ArrowUpRight className="w-5 h-5 transition-transform group-hover:rotate-45" />
            </button>
          </Link>
        </div>
      </main>

      {/* Confirmation Dialog */}
      {showConfirmDialog && (
        <div className="fixed inset-0 bg-charcoal/50 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-crystal rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mb-4">
                <Trash2 className="w-8 h-8 text-orange" />
              </div>
              <h3 className="text-xl font-bold text-ink mb-2">Hapus Materi?</h3>
              <p className="text-sm text-ash mb-6">
                Apakah Anda yakin ingin menghapus materi{" "}
                <strong>&quot;{judul}&quot;</strong>? Tindakan ini tidak dapat
                dibatalkan.
              </p>
              <div className="flex gap-3 w-full">
                <button
                  onClick={() => setShowConfirmDialog(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-pearl text-charcoal font-medium hover:bg-gray transition-colors"
                  disabled={isDeleting}
                >
                  Batal
                </button>
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-orange text-crystal font-medium hover:bg-orange/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isDeleting ? "Menghapus..." : "Ya, Hapus"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
