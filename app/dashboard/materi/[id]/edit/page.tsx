"use client";

import { useState, useTransition, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BookOpen,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";

interface MateriData {
  title: string;
  category: string;
  description: string;
  authorId: string;
}

export default function EditMateriPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();
  const { data: session } = useSession();

  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<MateriData>({
    title: "",
    category: "",
    description: "",
    authorId: "",
  });

  // Fetch initial data
  useEffect(() => {
    const fetchMateri = async () => {
      try {
        const res = await fetch(`/api/materi/${id}`);
        if (!res.ok) throw new Error("Gagal mengambil data materi");
        const data = await res.json();
        setFormData({
          title: data.title,
          category: data.category,
          description: data.description,
          authorId: data.author.id, // Ensure API returns author info
        });
      } catch (err) {
        setError("Gagal memuat materi");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchMateri();
  }, [id]);

  // Check permissions once data is loaded
  useEffect(() => {
    if (!loading && session && formData.authorId) {
      const isAuthor = formData.authorId === session.user.id;
      const isSuperCoach = session.user.role === "SUPER_COACH";

      if (!isAuthor && !isSuperCoach) {
        router.push("/dashboard/materi");
      }
    }
  }, [loading, session, formData.authorId, router]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const form = e.currentTarget;
    const data = new FormData(form);

    const title = data.get("title") as string;
    const category = data.get("category") as string;
    const description = data.get("description") as string;

    if (!title?.trim() || !category || !description?.trim()) {
      setError("Pastikan semua kolom terisi dengan benar.");
      return;
    }

    startTransition(async () => {
      try {
        const res = await fetch(`/api/materi/${id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: title.trim(),
            category,
            description: description.trim(),
          }),
        });

        if (!res.ok) {
          const errData = await res.json();
          throw new Error(errData.error || "Gagal mengupdate materi");
        }

        setSuccess(true);
        // Beri jeda sedikit agar user bisa melihat pesan sukses sebelum pindah
        setTimeout(() => router.push("/dashboard/materi"), 1500);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Gagal mengupdate materi."
        );
      }
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray">
        <Loader2 className="w-8 h-8 animate-spin text-blue" />
      </div>
    );
  }

  // If permission check fails, likely redirected, but show nothing or loading
  if (
    session &&
    formData.authorId &&
    formData.authorId !== session.user.id &&
    session.user.role !== "SUPER_COACH"
  ) {
    return null;
  }

  return (
    // Background: Cloud Grey (#F1F5F9)
    <div className="min-h-screen p-6 md:p-10 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        {/* Tombol Kembali */}
        <Link
          href="/dashboard/materi"
          className="inline-flex items-center text-sm font-medium text-ash hover:text-blue mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Library
        </Link>

        {/* Card Utama */}
        <div className="bg-gray rounded-2xl border border-pearl shadow-sm p-8 md:p-10">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-3 bg-blue/10 rounded-xl">
              <BookOpen className="w-6 h-6 text-blue" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-ink">Edit Materi</h1>
              <p className="text-sm text-ash">
                Perbarui detail materi pembelajaran.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Feedback Messages */}
            {error && (
              <div className="flex items-center gap-3 bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl animate-in fade-in zoom-in-95">
                <AlertCircle className="w-5 h-5" />
                <p className="text-sm font-medium">{error}</p>
              </div>
            )}

            {success && (
              <div className="flex items-center gap-3 bg-green/10 border border-green/20 text-green px-4 py-3 rounded-xl animate-in fade-in zoom-in-95">
                <CheckCircle2 className="w-5 h-5" />
                <p className="text-sm font-medium">
                  Materi berhasil diperbarui! Mengalihkan...
                </p>
              </div>
            )}

            {/* Title Input */}
            <div className="space-y-2">
              <label
                htmlFor="title"
                className="text-xs font-bold text-shadow uppercase tracking-wider ml-1"
              >
                Judul Materi
              </label>
              <Input
                id="title"
                name="title"
                defaultValue={formData.title}
                placeholder="Contoh: Dasar-dasar Pemrograman Web"
                className="h-12 bg-crystal border-pearl rounded-xl focus:ring-4 focus:ring-blue/5 focus:border-blue transition-all"
                required
                disabled={isPending}
              />
            </div>

            {/* Category Select */}
            <div className="space-y-2">
              <label
                htmlFor="category"
                className="text-xs font-bold text-shadow uppercase tracking-wider ml-1"
              >
                Kategori
              </label>
              <Select
                name="category"
                defaultValue={formData.category}
                required
                disabled={isPending}
              >
                <SelectTrigger className="h-12 bg-crystal border-pearl rounded-lg focus:ring-4 focus:ring-blue/5 focus:border-blue transition-all w-full">
                  <SelectValue placeholder="Pilih kategori materi" />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  className="rounded-xl border-pearl shadow-xl"
                >
                  <SelectGroup>
                    <SelectLabel className="text-slate">
                      Kategori Tersedia
                    </SelectLabel>
                    <SelectItem
                      value="Konsentrasi Keahlian"
                      className="rounded-lg"
                    >
                      Konsentrasi Keahlian
                    </SelectItem>
                    <SelectItem
                      value="Pelajaran Pilihan"
                      className="rounded-lg"
                    >
                      Pelajaran Pilihan
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Description Textarea */}
            <div className="space-y-2">
              <label
                htmlFor="description"
                className="text-xs font-bold text-shadow uppercase tracking-wider ml-1"
              >
                Deskripsi Singkat
              </label>
              <textarea
                id="description"
                name="description"
                defaultValue={formData.description}
                placeholder="Jelaskan apa yang akan dipelajari di materi ini..."
                className="w-full bg-crystal border border-pearl rounded-xl p-4 min-h-[150px] outline-none focus:ring-4 focus:ring-blue/5 focus:border-blue transition-all text-sm text-charcoal placeholder:text-slate"
                required
                disabled={isPending}
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isPending}
                className="w-full h-12 bg-blue hover:bg-navy text-crystal rounded-xl font-semibold transition-all shadow-lg shadow-blue/25 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98]"
              >
                {isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  "Simpan Perubahan"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
