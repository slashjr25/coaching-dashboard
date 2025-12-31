"use client";

import { useState, useEffect, useMemo } from "react";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Submission {
  id: string;
  status: "PENDING" | "APPROVED";
  submittedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
  task: {
    id: string;
    title: string;
    materi: {
      id: string;
      title: string;
      authorId: string;
    };
  };
  approvedBy?: {
    id: string;
    name: string;
  };
  scorePemahaman?: number;
  scoreSikap?: number;
  scoreProblemSolving?: number;
}

interface Materi {
  id: string;
  title: string;
  tasks: { id: string; title: string }[];
}

type SortOption = "newest" | "highest" | "lowest";

export default function NilaiPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [materiList, setMateriList] = useState<Materi[]>([]);
  const [selectedMateriId, setSelectedMateriId] = useState<string>("all");
  const [selectedTaskId, setSelectedTaskId] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [loading, setLoading] = useState(true);
  const [loadingMateri, setLoadingMateri] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [submissionToDelete, setSubmissionToDelete] =
    useState<Submission | null>(null);

  // Fetch all materi for dropdown
  useEffect(() => {
    const fetchMateri = async () => {
      try {
        const res = await fetch("/api/materi");
        if (res.ok) {
          const data = await res.json();
          setMateriList(data);
        }
      } catch (error) {
        console.error("Error fetching materi:", error);
      } finally {
        setLoadingMateri(false);
      }
    };
    fetchMateri();
  }, []);

  // Fetch submissions with filters
  const fetchSubmissions = useMemo(
    () => async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedMateriId !== "all")
          params.append("materiId", selectedMateriId);
        if (selectedTaskId !== "all") params.append("taskId", selectedTaskId);
        params.append("sortBy", sortBy);

        const res = await fetch(`/api/submissions?${params.toString()}`);
        if (res.ok) {
          const data = await res.json();
          setSubmissions(data);
        }
      } catch (error) {
        console.error("Error fetching submissions:", error);
      } finally {
        setLoading(false);
      }
    },
    [selectedMateriId, selectedTaskId, sortBy]
  );

  useEffect(() => {
    fetchSubmissions();
  }, [selectedMateriId, selectedTaskId, sortBy, fetchSubmissions]);

  // Get tasks based on selected materi
  const tasks = useMemo(() => {
    if (selectedMateriId === "all") {
      // Return all tasks from all materi
      return materiList.flatMap((m) =>
        m.tasks.map((t) => ({ ...t, materiTitle: m.title }))
      );
    }
    const materi = materiList.find((m) => m.id === selectedMateriId);
    return materi?.tasks || [];
  }, [selectedMateriId, materiList]);

  // Reset task when materi changes
  useEffect(() => {
    setSelectedTaskId("all");
  }, [selectedMateriId]);

  const calculateAverage = (sub: Submission) => {
    if (sub.scorePemahaman === null || sub.scorePemahaman === undefined) {
      return "-";
    }
    return Math.round(
      ((sub.scorePemahaman || 0) +
        (sub.scoreSikap || 0) +
        (sub.scoreProblemSolving || 0)) /
        3
    );
  };

  // Check if current user can delete a submission (is the materi author or Super Coach)
  const canDelete = (sub: Submission) => {
    return (
      session?.user?.role === "SUPER_COACH" ||
      session?.user?.id === sub.task.materi.authorId
    );
  };

  const openDeleteConfirm = (sub: Submission) => {
    setSubmissionToDelete(sub);
    setShowConfirmDialog(true);
  };

  const handleDelete = async () => {
    if (!submissionToDelete) return;

    setDeletingId(submissionToDelete.id);
    try {
      const res = await fetch(`/api/submissions/${submissionToDelete.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // Refresh the list
        fetchSubmissions();
        router.refresh();
      } else {
        const data = await res.json();
        alert(data.error || "Gagal menghapus nilai");
      }
    } catch (error) {
      console.error("Error deleting submission:", error);
      alert("Terjadi kesalahan saat menghapus nilai");
    } finally {
      setDeletingId(null);
      setShowConfirmDialog(false);
      setSubmissionToDelete(null);
    }
  };

  return (
    <>
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-ink">Daftar Nilai</h1>
          <p className="text-sm text-ash mt-1">
            Lihat semua nilai siswa dari berbagai materi dan tugas
          </p>
        </div>

        {/* Filters */}
        <div className="bg-gray rounded-lg shadow p-4">
          <div className="flex flex-wrap gap-4">
            {/* Materi Filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-charcoal mb-2">
                Filter Materi
              </label>
              <Select
                value={selectedMateriId}
                onValueChange={setSelectedMateriId}
                disabled={loadingMateri}
              >
                <SelectTrigger className="w-full bg-pearl shadow-xs shadow-black/20">
                  <SelectValue placeholder="Pilih Materi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Materi</SelectItem>
                  {materiList.map((materi) => (
                    <SelectItem key={materi.id} value={materi.id}>
                      {materi.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Task Filter */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-charcoal mb-2">
                Filter Tugas
              </label>
              <Select
                value={selectedTaskId}
                onValueChange={setSelectedTaskId}
                disabled={tasks.length === 0}
              >
                <SelectTrigger className="w-full bg-pearl shadow-xs shadow-black/20">
                  <SelectValue placeholder="Pilih Tugas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua Tugas</SelectItem>
                  {tasks.map((task) => (
                    <SelectItem key={task.id} value={task.id}>
                      {task.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Sort By */}
            <div className="flex-1 min-w-[200px]">
              <label className="block text-sm font-medium text-charcoal mb-2">
                Urutkan
              </label>
              <Select
                value={sortBy}
                onValueChange={(v) => setSortBy(v as SortOption)}
              >
                <SelectTrigger className="w-full bg-pearl shadow-xs shadow-black/20">
                  <SelectValue placeholder="Urutkan" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Terbaru</SelectItem>
                  <SelectItem value="highest">Nilai Tertinggi</SelectItem>
                  <SelectItem value="lowest">Nilai Terendah</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="bg-crystal rounded-lg shadow overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray">
                <TableHead className="font-semibold">Nama Siswa</TableHead>
                <TableHead className="font-semibold">Materi</TableHead>
                <TableHead className="font-semibold">Tugas</TableHead>
                <TableHead className="text-center font-semibold">
                  Status
                </TableHead>
                <TableHead className="text-center font-semibold">
                  Pemahaman
                </TableHead>
                <TableHead className="text-center font-semibold">
                  Sikap
                </TableHead>
                <TableHead className="text-center font-semibold">
                  Problem Solving
                </TableHead>
                <TableHead className="text-center font-semibold">
                  Rata-rata
                </TableHead>
                <TableHead className="text-center font-semibold">
                  Aksi
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="text-center py-8 text-gray-500"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-5 h-5 border-2 border-pearl border-t-blue rounded-full animate-spin" />
                      Memuat data...
                    </div>
                  </TableCell>
                </TableRow>
              ) : submissions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={9} className="text-center py-8 text-ash">
                    Tidak ada data nilai yang ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                submissions.map((sub) => (
                  <TableRow key={sub.id}>
                    <TableCell className="font-medium">
                      {sub.user.name}
                    </TableCell>
                    <TableCell className="text-ash">
                      {sub.task.materi.title}
                    </TableCell>
                    <TableCell className="text-ash">{sub.task.title}</TableCell>
                    <TableCell className="text-center">
                      <span
                        className={`inline-flex px-2.5 py-0.5 text-xs font-semibold rounded-full ${
                          sub.status === "APPROVED"
                            ? "bg-green/10 text-green"
                            : "bg-yellow/10 text-yellow"
                        }`}
                      >
                        {sub.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-center text-ash">
                      {sub.scorePemahaman ?? "-"}
                    </TableCell>
                    <TableCell className="text-center text-ash">
                      {sub.scoreSikap ?? "-"}
                    </TableCell>
                    <TableCell className="text-center text-ash">
                      {sub.scoreProblemSolving ?? "-"}
                    </TableCell>
                    <TableCell className="text-center font-bold text-blue">
                      {calculateAverage(sub)}
                    </TableCell>
                    <TableCell className="text-center">
                      {canDelete(sub) && (
                        <button
                          onClick={() => openDeleteConfirm(sub)}
                          disabled={deletingId === sub.id}
                          className="p-2 rounded-full text-orange hover:bg-orange/10 transition-colors disabled:opacity-50"
                          title="Hapus nilai"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && submissionToDelete && (
        <div className="fixed inset-0 bg-charcoal/50 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-crystal rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mb-4">
                <Trash2 className="w-8 h-8 text-orange" />
              </div>
              <h3 className="text-xl font-bold text-ink mb-2">Hapus Nilai?</h3>
              <p className="text-sm text-ash mb-6">
                Apakah Anda yakin ingin menghapus nilai{" "}
                <strong>{submissionToDelete.user.name}</strong> untuk tugas{" "}
                <strong>&quot;{submissionToDelete.task.title}&quot;</strong>?
                Tindakan ini tidak dapat dibatalkan.
              </p>
              <div className="flex gap-3 w-full">
                <button
                  onClick={() => {
                    setShowConfirmDialog(false);
                    setSubmissionToDelete(null);
                  }}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-pearl text-charcoal font-medium hover:bg-gray transition-colors"
                  disabled={deletingId !== null}
                >
                  Batal
                </button>
                <button
                  onClick={handleDelete}
                  disabled={deletingId !== null}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-orange text-crystal font-medium hover:bg-orange/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {deletingId ? "Menghapus..." : "Ya, Hapus"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
