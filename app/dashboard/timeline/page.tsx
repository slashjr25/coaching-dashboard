"use client";

import { useState, useEffect } from "react";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Trash2,
  Calendar,
  CheckCircle2,
  BookOpen,
  PenTool,
  Users,
  Trophy,
  Target,
  Lightbulb,
} from "lucide-react";

interface TimelineItem {
  id: string;
  month: string;
  week: number;
  items: string[];
}

const MONTHS = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

export default function TimelinePage() {
  const { data: session } = useSession();
  const [timelineItems, setTimelineItems] = useState<TimelineItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Form State
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(
    MONTHS[new Date().getMonth()]
  );
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [agendaItems, setAgendaItems] = useState<string[]>([""]);
  const [submitting, setSubmitting] = useState(false);

  // Role-based Suggestions
  const getSuggestions = () => {
    const role = session?.user?.role;
    switch (role) {
      case "SUPER_COACH":
        return [
          "🏆 Review Kinerja Master Coach",
          "📢 Briefing Strategi Bulanan",
          "🔍 Audit Materi Coaching",
          "💡 Inovasi Metode Pembelajaran",
        ];
      case "MASTER_COACH":
        return [
          "📚 Pembuatan Materi Baru",
          "👥 Sesi Mentoring dengan Coach",
          "📝 Review & Approval Tugas Coach",
          "🎓 Evaluasi Assessment Coach",
        ];
      case "COACH":
      default:
        return [
          "📖 Pelajari Materi Modul Baru",
          "✍️ Kerjakan Assessment/Tugas",
          "🗣️ Sesi Coaching dengan Master Coach",
          "🏫 Implementasi ke Siswa",
          "✅ Laporan Progress Mingguan",
        ];
    }
  };

  const addSuggestion = (text: string) => {
    // Add to the last empty slot or create new
    const lastItem = agendaItems[agendaItems.length - 1];
    if (lastItem === "") {
      const newItems = [...agendaItems];
      newItems[newItems.length - 1] = text;
      setAgendaItems(newItems);
    } else {
      setAgendaItems([...agendaItems, text]);
    }
  };

  // Helper to get icon based on keyword
  const getIconForActivity = (text: string) => {
    const lower = text.toLowerCase();
    if (
      lower.includes("materi") ||
      lower.includes("belajar") ||
      lower.includes("pelajari")
    )
      return <BookOpen className="w-5 h-5 text-blue" />;
    if (
      lower.includes("tugas") ||
      lower.includes("assessment") ||
      lower.includes("kerjakan")
    )
      return <PenTool className="w-5 h-5 text-orange" />;
    if (
      lower.includes("coaching") ||
      lower.includes("mentoring") ||
      lower.includes("sesi")
    )
      return <Users className="w-5 h-5 text-purple-600" />;
    if (lower.includes("review") || lower.includes("evaluasi"))
      return <Target className="w-5 h-5 text-green-600" />;
    if (lower.includes("project") || lower.includes("inovasi"))
      return <Lightbulb className="w-5 h-5 text-yellow-500" />;
    if (lower.includes("super") || lower.includes("master"))
      return <Trophy className="w-5 h-5 text-red-500" />;
    return <CheckCircle2 className="w-5 h-5 text-gray-400" />;
  };

  useEffect(() => {
    const fetchTimeline = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/timeline?year=${selectedYear}`);
        if (res.ok) {
          const data = await res.json();
          setTimelineItems(data);
        }
      } catch (error) {
        console.error("Failed to fetch timeline:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTimeline();
  }, [selectedYear]);

  const refreshTimeline = async () => {
    try {
      const res = await fetch(`/api/timeline?year=${selectedYear}`);
      if (res.ok) {
        const data = await res.json();
        setTimelineItems(data);
      }
    } catch (error) {
      console.error("Failed to fetch timeline:", error);
    }
  };

  const handleAddItem = () => {
    setAgendaItems([...agendaItems, ""]);
  };

  const handleRemoveItem = (index: number) => {
    const newItems = agendaItems.filter((_, i) => i !== index);
    setAgendaItems(newItems.length ? newItems : [""]);
  };

  const handleItemChange = (index: number, value: string) => {
    const newItems = [...agendaItems];
    newItems[index] = value;
    setAgendaItems(newItems);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const validItems = agendaItems.filter((item) => item.trim() !== "");
    if (validItems.length === 0) {
      alert("Please add at least one agenda item.");
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/timeline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          year: selectedYear,
          month: selectedMonth,
          week: selectedWeek,
          items: validItems,
        }),
      });

      if (res.ok) {
        await refreshTimeline();
        setAgendaItems([""]); // Reset form
        alert("Timeline updated successfully!");
      } else {
        alert("Failed to update timeline.");
      }
    } catch (error) {
      console.error("Error submitting:", error);
      alert("An error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this week data?")) return;
    try {
      const res = await fetch(`/api/timeline?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        refreshTimeline();
      }
    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  const getItemsForMonthWeek = (month: string, week: number) => {
    return timelineItems.find(
      (item) => item.month === month && item.week === week
    );
  };

  const canManageTimeline =
    session?.user?.role === "SUPER_COACH" ||
    session?.user?.role === "MASTER_COACH";

  return (
    <div className="p-8 space-y-10 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-ink dark:text-crystal">
            Timeline{" "}
            {session?.user?.role === "MASTER_COACH"
              ? "Master Coach"
              : session?.user?.role === "SUPER_COACH"
              ? "Super Coach"
              : "Coaching Journey"}
            {selectedYear && (
              <span className="text-blue ml-2">{selectedYear}</span>
            )}
          </h1>
          <p className="text-ash mt-2 text-lg">
            Pantau target dan aktivitas coaching mingguan Anda
          </p>
        </div>
      </div>

      <div
        className={`grid grid-cols-1 gap-8 ${
          canManageTimeline
            ? "lg:grid-cols-3"
            : "lg:grid-cols-1 max-w-4xl mx-auto w-full"
        }`}
      >
        {/* Form Section - Only for Authorized Roles */}
        {canManageTimeline && (
          <div className="lg:col-span-1">
            <div className="bg-crystal dark:bg-charcoal rounded-2xl shadow-xl p-6 border border-pearl dark:border-shadow sticky top-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-ink dark:text-pearl">
                <Calendar className="w-6 h-6 text-blue" />
                Susun Jadwal
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Year Month Week Selectors */}
                <div>
                  <Label htmlFor="year" className="text-base font-semibold">
                    Tahun
                  </Label>
                  <div className="flex gap-2 items-center mt-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSelectedYear(selectedYear - 1)}
                    >
                      -
                    </Button>
                    <Input
                      id="year"
                      type="number"
                      value={selectedYear}
                      onChange={(e) =>
                        setSelectedYear(parseInt(e.target.value))
                      }
                      className="text-center font-bold text-lg"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSelectedYear(selectedYear + 1)}
                    >
                      +
                    </Button>
                  </div>
                </div>

                <div>
                  <Label htmlFor="month" className="text-base font-semibold">
                    Bulan
                  </Label>
                  <Select
                    value={selectedMonth}
                    onValueChange={setSelectedMonth}
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Pilih Bulan" />
                    </SelectTrigger>
                    <SelectContent position="popper">
                      {MONTHS.map((month) => (
                        <SelectItem key={month} value={month}>
                          {month}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="week" className="text-base font-semibold">
                    Minggu ke-
                  </Label>
                  <div className="flex gap-2 mt-2">
                    {[1, 2, 3, 4].map((w) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setSelectedWeek(w)}
                        className={`flex-1 py-3 text-lg font-medium rounded-lg border transition-all ${
                          selectedWeek === w
                            ? "bg-blue text-crystal border-blue shadow-md transform scale-105"
                            : "bg-crystal text-charcoal border-pearl hover:bg-gray dark:bg-charcoal dark:text-pearl dark:border-shadow"
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Suggestions Section */}
                <div className="bg-blue/5 p-4 rounded-xl border border-blue/10">
                  <Label className="text-sm font-semibold text-blue mb-2 block">
                    💡 Rekomendasi Kegiatan (
                    {session?.user?.role?.replace("_", " ")})
                  </Label>
                  <div className="flex flex-wrap gap-2">
                    {getSuggestions().map((suggestion, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => addSuggestion(suggestion)}
                        className="text-xs bg-white border border-blue/20 text-ink px-2 py-1 rounded-full hover:bg-blue hover:text-white transition-colors text-left"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-base font-semibold">
                    Daftar Kegiatan
                  </Label>
                  <div className="space-y-3 mt-2">
                    {agendaItems.map((item, index) => (
                      <div key={index} className="flex gap-2 items-center">
                        <div className="mt-1">{getIconForActivity(item)}</div>
                        <Input
                          value={item}
                          onChange={(e) =>
                            handleItemChange(index, e.target.value)
                          }
                          placeholder={`Kegiatan ${index + 1}`}
                          className="flex-1"
                        />
                        {agendaItems.length > 1 && (
                          <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={() => handleRemoveItem(index)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleAddItem}
                      className="w-full border-dashed"
                    >
                      <Plus className="w-4 h-4 mr-2" /> Tambah baris
                    </Button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-navy text-crystal py-4 text-lg rounded-xl shadow-lg"
                >
                  {submitting ? "Menyimpan..." : "Simpan Jadwal"}
                </Button>
              </form>
            </div>
          </div>
        )}

        {/* Timeline Display Section */}
        <div
          className={
            canManageTimeline ? "lg:col-span-2 space-y-8" : "w-full space-y-8"
          }
        >
          {loading ? (
            <div className="text-center py-20 text-ash text-xl">
              Memuat timeline...
            </div>
          ) : (
            MONTHS.map((month) => {
              const hasData = [1, 2, 3, 4].some((w) =>
                getItemsForMonthWeek(month, w)
              );
              if (!hasData) return null;

              return (
                <div
                  key={month}
                  className="bg-crystal dark:bg-charcoal rounded-3xl shadow-sm border border-pearl dark:border-shadow overflow-hidden relative"
                >
                  {/* Month Line */}
                  <div className="absolute left-8 top-16 bottom-0 w-0.5 bg-gray-200"></div>

                  <div className="bg-gray dark:bg-charcoal/50 p-6 border-b border-pearl dark:border-shadow relative z-10">
                    <h3 className="text-2xl font-black text-ink dark:text-crystal uppercase tracking-wider">
                      {month}
                    </h3>
                  </div>
                  <div className="p-6 grid gap-6 relative z-10">
                    {[1, 2, 3, 4].map((week) => {
                      const data = getItemsForMonthWeek(month, week);
                      if (!data) return null;

                      return (
                        <div key={week} className="flex gap-6 group">
                          {/* Week Indicator */}
                          <div className="flex flex-col items-center">
                            <div className="w-16 h-16 rounded-2xl bg-blue/10 flex items-center justify-center border-4 border-white shadow-sm z-10 text-blue font-bold text-lg">
                              Mg {week}
                            </div>
                          </div>

                          {/* Content Card */}
                          <div className="flex-1 bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-all">
                            <div className="flex items-start justify-between mb-3">
                              <h4 className="font-bold text-gray-900 text-lg">
                                Target
                              </h4>
                              {canManageTimeline && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => handleDelete(data.id)}
                                  className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-500 hover:bg-red-50"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              )}
                            </div>

                            <ul className="space-y-3">
                              {data.items.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                                >
                                  <div className="mt-0.5 p-1.5 bg-gray-100 rounded-md">
                                    {getIconForActivity(item)}
                                  </div>
                                  <span className="text-gray-700 font-medium leading-relaxed">
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}

          {!loading && timelineItems.length === 0 && (
            <div className="text-center py-20">
              <div className="inline-flex p-4 rounded-full bg-blue/10 text-blue mb-4">
                <Calendar className="w-10 h-10" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Jadwal Kosong</h3>
              <p className="text-gray-500 mt-2">
                Mulai susun rencana coaching Anda dengan memilih tahun dan
                bulan.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
