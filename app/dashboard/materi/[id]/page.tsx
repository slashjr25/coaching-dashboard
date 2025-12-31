"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "@/lib/auth-client";
import { notFound, useParams } from "next/navigation";
import { Edit, Trash2, UserPlus, X, Users } from "lucide-react";

interface Submission {
  id: string;
  status: "PENDING" | "APPROVED";
  submittedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
  approvedBy?: {
    id: string;
    name: string;
  };
}

interface Task {
  id: string;
  title: string;
  content: string;
  level: "STUDENT" | "COACH" | "MASTER_COACH";
  createdAt: string;
  userSubmission?: Submission;
  submissions?: Submission[];
}

interface Author {
  id: string;
  name: string;
}

interface Coach {
  id: string;
  name: string;
  email: string;
  image?: string;
}

interface CoachAssignment {
  id: string;
  coachId: string;
  assignedAt: string;
  coach: Coach;
}

interface Materi {
  id: string;
  title: string;
  description: string;
  category: string;
  pptUrl?: string;
  author: Author;
  tasks: Task[];
  createdAt: string;
}

export default function MateriDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: session, isPending: sessionPending } = useSession();

  const [materi, setMateri] = useState<Materi | null>(null);
  const [loading, setLoading] = useState(true);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskContent, setTaskContent] = useState("");
  const [taskLevel, setTaskLevel] = useState<
    "STUDENT" | "COACH" | "MASTER_COACH"
  >("STUDENT");
  const [submitting, setSubmitting] = useState(false);
  const [selectedTaskSubmissions, setSelectedTaskSubmissions] = useState<
    string | null
  >(null);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loadingSubmissions, setLoadingSubmissions] = useState(false);

  // Edit & Delete Task State
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);
  const [showDeleteTaskConfirm, setShowDeleteTaskConfirm] = useState(false);

  // Grading State
  const [gradingSubmissionId, setGradingSubmissionId] = useState<string | null>(
    null
  );
  const [gradingTaskId, setGradingTaskId] = useState<string | null>(null);
  const [scores, setScores] = useState({
    pemahaman: 0,
    sikap: 0,
    problemSolving: 0,
  });

  // Coach Assignment State
  const [assignedCoaches, setAssignedCoaches] = useState<CoachAssignment[]>([]);
  const [availableCoaches, setAvailableCoaches] = useState<Coach[]>([]);
  const [showCoachModal, setShowCoachModal] = useState(false);
  const [selectedCoachId, setSelectedCoachId] = useState<string>("");
  const [assigningCoach, setAssigningCoach] = useState(false);
  const [loadingCoaches, setLoadingCoaches] = useState(false);

  const isAuthor =
    session?.user?.role === "MASTER_COACH" &&
    session?.user?.id === materi?.author?.id;

  const canManage = isAuthor || session?.user?.role === "SUPER_COACH";
  const isAssignedCoach = assignedCoaches.some(
    (a) => a.coachId === session?.user?.id
  );

  const fetchMateri = useCallback(async () => {
    try {
      const res = await fetch(`/api/materi/${id}`);
      if (!res.ok) {
        setMateri(null);
        return;
      }
      const data = await res.json();
      setMateri(data);
    } catch (error) {
      console.error("Error fetching materi:", error);
      setMateri(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  const fetchSubmissions = async (taskId: string) => {
    setLoadingSubmissions(true);
    try {
      const res = await fetch(`/api/materi/${id}/task/${taskId}/submissions`);
      if (res.ok) {
        const data = await res.json();
        setSubmissions(data);
      }
    } catch (error) {
      console.error("Error fetching submissions:", error);
    } finally {
      setLoadingSubmissions(false);
    }
  };

  // Fetch assigned coaches for this materi
  const fetchAssignedCoaches = useCallback(async () => {
    try {
      const res = await fetch(`/api/materi/${id}/coaches`);
      if (res.ok) {
        const data = await res.json();
        setAssignedCoaches(data);
      }
    } catch (error) {
      console.error("Error fetching assigned coaches:", error);
    }
  }, [id]);

  // Fetch available coaches (all users with COACH role)
  const fetchAvailableCoaches = async () => {
    setLoadingCoaches(true);
    try {
      const res = await fetch("/api/users/coaches");
      if (res.ok) {
        const data = await res.json();
        setAvailableCoaches(data);
      }
    } catch (error) {
      console.error("Error fetching available coaches:", error);
    } finally {
      setLoadingCoaches(false);
    }
  };

  // Assign a coach to this materi
  const handleAssignCoach = async () => {
    if (!selectedCoachId) return;

    setAssigningCoach(true);
    try {
      const res = await fetch(`/api/materi/${id}/coaches`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ coachId: selectedCoachId }),
      });

      if (res.ok) {
        fetchAssignedCoaches();
        setSelectedCoachId("");
        setShowCoachModal(false);
        alert("Coach berhasil ditugaskan!");
      } else {
        const error = await res.json();
        alert(
          `${error.error}${
            error.details ? ` (${error.details})` : ""
          } || "Gagal menugaskan coach"`
        );
      }
    } catch (error) {
      console.error("Error assigning coach:", error);
      alert("Terjadi kesalahan");
    } finally {
      setAssigningCoach(false);
    }
  };

  // Remove a coach from this materi
  const handleRemoveCoach = async (coachId: string) => {
    if (!confirm("Yakin ingin menghapus coach ini dari materi?")) return;

    try {
      const res = await fetch(`/api/materi/${id}/coaches?coachId=${coachId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        fetchAssignedCoaches();
        alert("Coach berhasil dihapus dari materi!");
      } else {
        const error = await res.json();
        alert(error.error || "Gagal menghapus coach");
      }
    } catch (error) {
      console.error("Error removing coach:", error);
      alert("Terjadi kesalahan");
    }
  };

  // Open coach assignment modal
  const openCoachModal = () => {
    fetchAvailableCoaches();
    setShowCoachModal(true);
  };

  useEffect(() => {
    if (id) {
      fetchMateri();
      fetchAssignedCoaches();
    }
  }, [id, fetchMateri, fetchAssignedCoaches]);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim() || !taskContent.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch(`/api/materi/${id}/task`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: taskTitle,
          content: taskContent,
          level: taskLevel,
        }),
      });

      if (res.ok) {
        setTaskTitle("");
        setTaskContent("");
        setTaskLevel("STUDENT");
        setShowTaskForm(false);
        fetchMateri();
      } else {
        const error = await res.json();
        alert(
          `${error.message}${
            error.details ? ` (${error.details})` : ""
          } || "Gagal membuat tugas"`
        );
      }
    } catch (error) {
      console.error("Error creating task:", error);
      alert("Terjadi kesalahan");
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmitTask = async (taskId: string) => {
    try {
      const res = await fetch(`/api/materi/${id}/task/${taskId}/submissions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        fetchMateri();
        alert("Tugas berhasil disubmit! Menunggu persetujuan.");
      } else {
        const error = await res.json();
        alert(error.message || "Gagal submit tugas");
      }
    } catch (error) {
      console.error("Error submitting task:", error);
      alert("Terjadi kesalahan");
    }
  };

  const handleUpdateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !editingTask ||
      !editingTask.title.trim() ||
      !editingTask.content.trim()
    )
      return;

    setSubmitting(true);
    try {
      const res = await fetch(`/api/materi/${id}/task/${editingTask.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: editingTask.title,
          content: editingTask.content,
        }),
      });

      if (res.ok) {
        setEditingTask(null);
        fetchMateri();
        alert("Tugas berhasil diperbarui!");
      } else {
        const error = await res.json();
        alert(error.message || "Gagal mengupdate tugas");
      }
    } catch (error) {
      console.error("Error updating task:", error);
      alert("Terjadi kesalahan");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTask = async () => {
    if (!deletingTaskId) return;

    try {
      const res = await fetch(`/api/materi/${id}/task/${deletingTaskId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        setDeletingTaskId(null);
        setShowDeleteTaskConfirm(false);
        fetchMateri();
        alert("Tugas berhasil dihapus!");
      } else {
        const error = await res.json();
        alert(error.message || "Gagal menghapus tugas");
      }
    } catch (error) {
      console.error("Error deleting task:", error);
      alert("Terjadi kesalahan");
    }
  };

  const openDeleteTaskConfirm = (taskId: string) => {
    setDeletingTaskId(taskId);
    setShowDeleteTaskConfirm(true);
  };

  const openGradingModal = (taskId: string, submissionId: string) => {
    setGradingSubmissionId(submissionId);
    setGradingTaskId(taskId);
    setScores({ pemahaman: 0, sikap: 0, problemSolving: 0 });
  };

  const submitGrading = async () => {
    if (!gradingSubmissionId || !gradingTaskId) return;

    // Validate scores
    if (
      scores.pemahaman < 0 ||
      scores.sikap < 0 ||
      scores.problemSolving < 0 ||
      scores.pemahaman > 100 ||
      scores.sikap > 100 ||
      scores.problemSolving > 100
    ) {
      alert("Nilai harus antara 0 - 100");
      return;
    }

    try {
      const res = await fetch(
        `/api/materi/${id}/task/${gradingTaskId}/submissions/${gradingSubmissionId}/approve`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(scores),
        }
      );

      if (res.ok) {
        fetchSubmissions(gradingTaskId);
        alert("Submission berhasil dinilai & di-approve!");
        setGradingSubmissionId(null);
        setGradingTaskId(null);
      } else {
        const error = await res.json();
        alert(error.message || "Gagal approve submission");
      }
    } catch (error) {
      console.error("Error approving submission:", error);
      alert("Terjadi kesalahan");
    }
  };

  const toggleSubmissions = (taskId: string) => {
    if (selectedTaskSubmissions === taskId) {
      setSelectedTaskSubmissions(null);
      setSubmissions([]);
    } else {
      setSelectedTaskSubmissions(taskId);
      fetchSubmissions(taskId);
    }
  };

  if (loading || sessionPending) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded w-full"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>
    );
  }

  if (!materi) {
    return notFound();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-6">
      {/* Header */}
      <div className="bg-white rounded-lg shadow p-6 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-indigo-700 bg-indigo-100 rounded-full mb-2">
              {materi.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900">{materi.title}</h1>
          </div>
        </div>

        <p className="text-gray-600 leading-relaxed">{materi.description}</p>

        <div className="flex items-center gap-4 pt-3 border-t">
          <p className="text-sm text-gray-500">
            Dibuat oleh:{" "}
            <span className="font-semibold text-gray-900">
              {materi.author.name}
            </span>
          </p>
          {materi.pptUrl && (
            <a
              href={materi.pptUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-indigo-600 hover:text-indigo-800 underline"
            >
              📎 Lihat Materi PPT
            </a>
          )}
        </div>
      </div>

      {/* Coach Assignment Section - Only visible for canManage */}
      {canManage && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-blue" />
              <h2 className="text-xl font-semibold text-gray-900">
                Coach Pendamping ({assignedCoaches.length})
              </h2>
            </div>
            <button
              onClick={openCoachModal}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium flex items-center gap-2"
            >
              <UserPlus className="w-4 h-4" />
              Tambah Coach
            </button>
          </div>

          {assignedCoaches.length === 0 ? (
            <p className="text-gray-500 text-center py-6">
              Belum ada coach yang ditugaskan untuk materi ini
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {assignedCoaches.map((assignment) => (
                <div
                  key={assignment.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue/20 flex items-center justify-center text-blue font-bold">
                      {assignment.coach.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {assignment.coach.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        {assignment.coach.email}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveCoach(assignment.coachId)}
                    className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Hapus Coach"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Coach Assignment Modal */}
      {showCoachModal && (
        <div className="fixed inset-0 flex bg-charcoal/50 items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-ink">Tambah Coach</h3>
              <button
                onClick={() => setShowCoachModal(false)}
                className="p-1 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {loadingCoaches ? (
              <div className="flex items-center justify-center py-8">
                <div className="w-6 h-6 border-2 border-gray-300 border-t-blue rounded-full animate-spin" />
              </div>
            ) : availableCoaches.length === 0 ? (
              <p className="text-gray-500 text-center py-8">
                Tidak ada coach yang tersedia
              </p>
            ) : (
              <>
                <div className="space-y-2 max-h-64 overflow-y-auto mb-4">
                  {availableCoaches
                    .filter(
                      (coach) =>
                        !assignedCoaches.some((a) => a.coachId === coach.id)
                    )
                    .map((coach) => (
                      <label
                        key={coach.id}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                          selectedCoachId === coach.id
                            ? "border-blue bg-blue/5"
                            : "border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name="coach"
                          value={coach.id}
                          checked={selectedCoachId === coach.id}
                          onChange={(e) => setSelectedCoachId(e.target.value)}
                          className="w-4 h-4 text-blue"
                        />
                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-medium text-sm">
                          {coach.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {coach.name}
                          </p>
                          <p className="text-sm text-gray-500">{coach.email}</p>
                        </div>
                      </label>
                    ))}
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setShowCoachModal(false)}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm font-medium"
                  >
                    Batal
                  </button>
                  <button
                    onClick={handleAssignCoach}
                    disabled={!selectedCoachId || assigningCoach}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm font-medium disabled:opacity-50"
                  >
                    {assigningCoach ? "Menyimpan..." : "Tugaskan Coach"}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Daftar Tugas ({materi.tasks.length})
          </h2>
          {canManage && (
            <button
              onClick={() => setShowTaskForm(!showTaskForm)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
            >
              {showTaskForm ? "Batal" : "+ Tambah Tugas"}
            </button>
          )}
        </div>

        {/* Create Task Form */}
        {showTaskForm && canManage && (
          <form
            onSubmit={handleCreateTask}
            className="mb-6 p-4 bg-gray-50 rounded-lg border"
          >
            <h3 className="font-medium text-gray-900 mb-3">Buat Tugas Baru</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Judul Tugas
                </label>
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  placeholder="Masukkan judul tugas"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Deskripsi / Instruksi
                </label>
                <textarea
                  value={taskContent}
                  onChange={(e) => setTaskContent(e.target.value)}
                  placeholder="Masukkan deskripsi atau instruksi tugas"
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Level Assessment
                </label>
                <select
                  value={taskLevel}
                  onChange={(e) =>
                    setTaskLevel(
                      e.target.value as "STUDENT" | "COACH" | "MASTER_COACH"
                    )
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                >
                  <option value="STUDENT">
                    🎓 Level Siswa - Dinilai oleh Master Coach & Coach
                  </option>
                  <option value="COACH">
                    👥 Level Coach - Dinilai oleh Master Coach (lebih tinggi)
                  </option>
                  {/* Hanya Super Coach yang bisa membuat tugas level Master Coach */}
                  {session?.user?.role === "SUPER_COACH" && (
                    <option value="MASTER_COACH">
                      🏆 Level Master Coach - Dinilai oleh Super Coach
                      (tertinggi)
                    </option>
                  )}
                </select>
                <p className="text-xs text-gray-500 mt-1">
                  Pilih level sesuai target peserta yang akan mengerjakan tugas
                  ini
                </p>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium disabled:opacity-50"
              >
                {submitting ? "Menyimpan..." : "Simpan Tugas"}
              </button>
            </div>
          </form>
        )}

        {materi.tasks.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            Belum ada tugas untuk materi ini
          </p>
        ) : (
          <div className="space-y-4">
            {materi.tasks
              // No filter: Everyone can see all tasks as per request

              .map((task: Task) => {
                // Determine level badge color and text
                const levelConfig = {
                  STUDENT: {
                    bg: "bg-green-100",
                    text: "text-green-700",
                    label: "🎓 Siswa",
                  },
                  COACH: {
                    bg: "bg-blue-100",
                    text: "text-blue-700",
                    label: "👥 Coach",
                  },
                  MASTER_COACH: {
                    bg: "bg-purple-100",
                    text: "text-purple-700",
                    label: "🏆 Master Coach",
                  },
                };
                const level = levelConfig[task.level] || levelConfig.STUDENT;

                // Check if user can submit this task based on level
                const userRole = session?.user?.role;
                const canSubmit =
                  (task.level === "STUDENT" &&
                    userRole === "COACH" &&
                    !isAssignedCoach) ||
                  (task.level === "COACH" &&
                    userRole === "COACH" &&
                    isAssignedCoach) ||
                  (task.level === "MASTER_COACH" &&
                    userRole === "MASTER_COACH" &&
                    (session?.user?.id === materi?.author?.id ||
                      session?.user?.role === "SUPER_COACH"));
                // Note: we allow Super Coach to submit too if they want, but mainly for the author.
                // The key is that authors can NOW submit for MASTER_COACH level tasks.

                return (
                  <div
                    key={task.id}
                    className="border border-gray-200 rounded-lg overflow-hidden"
                  >
                    <div className="p-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`px-2 py-0.5 text-xs font-semibold rounded-full ${level.bg} ${level.text}`}
                        >
                          {level.label}
                        </span>
                        <h3 className="font-semibold text-gray-900">
                          {task.title}
                        </h3>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">
                        {task.content}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-400">
                          Dibuat:{" "}
                          {new Date(task.createdAt).toLocaleDateString("id-ID")}
                        </span>
                        <div className="flex gap-2">
                          {/* Submit button - based on level matching */}
                          {session && canSubmit && (
                            <button
                              onClick={() => handleSubmitTask(task.id)}
                              className="px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                            >
                              ✓ Selesaikan Tugas
                            </button>
                          )}

                          {/* View submissions button: 
                              - For STUDENT/COACH tasks: author and super coach can see.
                              - For MASTER_COACH tasks: only super coach can see.
                          */}
                          {(canManage ||
                            (isAssignedCoach && task.level === "STUDENT")) &&
                            (task.level !== "MASTER_COACH" ||
                              session?.user?.role === "SUPER_COACH") && (
                              <button
                                onClick={() => toggleSubmissions(task.id)}
                                className="px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                              >
                                {selectedTaskSubmissions === task.id
                                  ? "Tutup"
                                  : "Lihat Submissions"}
                              </button>
                            )}

                          {canManage &&
                            (task.level !== "MASTER_COACH" ||
                              session?.user?.role === "SUPER_COACH") && (
                              <>
                                <button
                                  onClick={() => setEditingTask(task)}
                                  className="p-1.5 bg-blue/10 text-blue rounded-lg hover:bg-blue/20 transition-colors"
                                  title="Edit Tugas"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => openDeleteTaskConfirm(task.id)}
                                  className="p-1.5 bg-orange/10 text-orange rounded-lg hover:bg-orange/20 transition-colors"
                                  title="Hapus Tugas"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </>
                            )}
                        </div>
                      </div>
                    </div>

                    {/* Submissions Table */}
                    {(canManage ||
                      (isAssignedCoach && task.level === "STUDENT")) &&
                      selectedTaskSubmissions === task.id && (
                        <div className="border-t bg-gray-50 p-4">
                          <h4 className="font-medium text-gray-900 mb-3">
                            Daftar Submission
                          </h4>
                          {loadingSubmissions ? (
                            <p className="text-gray-500 text-sm">Memuat...</p>
                          ) : submissions.length === 0 ? (
                            <p className="text-gray-500 text-sm">
                              Belum ada yang mengerjakan tugas ini
                            </p>
                          ) : (
                            <div className="overflow-x-auto">
                              <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-100">
                                  <tr>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                      Nama
                                    </th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                      Email
                                    </th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                      Status
                                    </th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                      Waktu Submit
                                    </th>
                                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">
                                      Aksi
                                    </th>
                                  </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                  {submissions.map((submission) => (
                                    <tr key={submission.id}>
                                      <td className="px-4 py-2 text-sm text-gray-900">
                                        {submission.user.name}
                                      </td>
                                      <td className="px-4 py-2 text-sm text-gray-500">
                                        {submission.user.email}
                                      </td>
                                      <td className="px-4 py-2">
                                        <span
                                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                                            submission.status === "APPROVED"
                                              ? "bg-green-100 text-green-800"
                                              : "bg-yellow-100 text-yellow-800"
                                          }`}
                                        >
                                          {submission.status}
                                        </span>
                                      </td>
                                      <td className="px-4 py-2 text-sm text-gray-500">
                                        {new Date(
                                          submission.submittedAt
                                        ).toLocaleString("id-ID")}
                                      </td>
                                      <td className="px-4 py-2">
                                        {submission.status === "PENDING" ? (
                                          (() => {
                                            const canApproveThis =
                                              session?.user?.role ===
                                                "SUPER_COACH" ||
                                              (isAuthor &&
                                                (task.level === "COACH" ||
                                                  task.level === "STUDENT")) ||
                                              (isAssignedCoach &&
                                                task.level === "STUDENT");

                                            return canApproveThis ? (
                                              <button
                                                onClick={() =>
                                                  openGradingModal(
                                                    task.id,
                                                    submission.id
                                                  )
                                                }
                                                className="px-3 py-1 bg-green-600 text-white rounded text-xs font-medium hover:bg-green-700"
                                              >
                                                Nilai & Approve
                                              </button>
                                            ) : (
                                              <span className="text-xs text-gray-400 italic">
                                                Awaiting assessment
                                              </span>
                                            );
                                          })()
                                        ) : (
                                          <span className="text-xs text-gray-500">
                                            Approved by{" "}
                                            {submission.approvedBy?.name}
                                          </span>
                                        )}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          )}
                        </div>
                      )}
                  </div>
                );
              })}
          </div>
        )}
      </div>

      {/* Edit Task Modal */}
      {editingTask && (
        <div className="fixed inset-0 flex bg-charcoal/50 items-center justify-center p-4 z-50 backdrop-blur-sm">
          <form
            onSubmit={handleUpdateTask}
            className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 animate-in fade-in zoom-in duration-200"
          >
            <h3 className="text-lg font-bold text-ink mb-4">Edit Tugas</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">
                  Judul Tugas
                </label>
                <input
                  type="text"
                  value={editingTask.title}
                  onChange={(e) =>
                    editingTask &&
                    setEditingTask({ ...editingTask, title: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-pearl rounded-lg focus:ring-2 focus:ring-blue/20 focus:border-blue outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-1">
                  Deskripsi / Instruksi
                </label>
                <textarea
                  value={editingTask.content}
                  onChange={(e) =>
                    editingTask &&
                    setEditingTask({ ...editingTask, content: e.target.value })
                  }
                  rows={4}
                  className="w-full px-3 py-2 border border-pearl rounded-lg focus:ring-2 focus:ring-blue/20 focus:border-blue outline-none"
                  required
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setEditingTask(null)}
                className="px-4 py-2 border border-pearl text-charcoal hover:bg-gray rounded-lg text-sm font-medium transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2 bg-blue text-crystal hover:bg-navy rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
              >
                {submitting ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Delete Task Confirmation */}
      {showDeleteTaskConfirm && (
        <div className="fixed inset-0 flex bg-charcoal/50 items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 animate-in fade-in zoom-in duration-200 text-center">
            <div className="w-16 h-16 bg-orange/10 rounded-full flex items-center justify-center mb-4 mx-auto">
              <Trash2 className="w-8 h-8 text-orange" />
            </div>
            <h3 className="text-xl font-bold text-ink mb-2">Hapus Tugas?</h3>
            <p className="text-sm text-ash mb-6">
              Apakah Anda yakin ingin menghapus tugas ini? Semua data submission
              terkait akan ikut terhapus.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowDeleteTaskConfirm(false);
                  setDeletingTaskId(null);
                }}
                className="flex-1 px-4 py-2 border border-pearl text-charcoal hover:bg-gray rounded-lg text-sm font-medium transition-colors"
              >
                Batal
              </button>
              <button
                onClick={handleDeleteTask}
                className="flex-1 px-4 py-2 bg-orange text-crystal hover:bg-orange/90 rounded-lg text-sm font-medium transition-colors"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grading Modal */}
      {gradingSubmissionId && (
        <div className="fixed inset-0 flex bg-black/50 items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Penilaian Submission
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Pemahaman (0-100)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={scores.pemahaman}
                  onChange={(e) =>
                    setScores({
                      ...scores,
                      pemahaman: parseInt(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sikap (0-100)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={scores.sikap}
                  onChange={(e) =>
                    setScores({
                      ...scores,
                      sikap: parseInt(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Problem Solving (0-100)
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={scores.problemSolving}
                  onChange={(e) =>
                    setScores({
                      ...scores,
                      problemSolving: parseInt(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => {
                  setGradingSubmissionId(null);
                  setGradingTaskId(null);
                }}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg text-sm font-medium"
              >
                Batal
              </button>
              <button
                onClick={submitGrading}
                className="px-4 py-2 bg-green-600 text-white hover:bg-green-700 rounded-lg text-sm font-medium"
              >
                Simpan & Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
