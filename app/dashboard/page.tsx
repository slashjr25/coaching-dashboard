import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import {
  Calendar,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
  User,
  Activity,
  AlertCircle,
  TrendingUp,
  Briefcase,
} from "lucide-react";
import Link from "next/link";

interface MasterPerformance {
  id: string;
  name: string;
  email: string;
  _count: {
    materi: number;
    approvals: number;
  };
}

interface StudentMonitoringItem {
  id: string;
  name: string;
  email: string;
  pendingCount: number;
}

interface AuthoredMateri {
  id: string;
  title: string;
  category: string;
  _count: {
    tasks: number;
    assignedCoaches: number;
  };
}

interface AssignedCoaching {
  id: string;
  materiId: string;
  materi: {
    id: string;
    title: string;
    category: string;
    author: { name: string };
    _count: { tasks: number };
  };
}

interface PendingTask {
  id: string;
  title: string;
  materiId: string;
  materi: {
    id: string;
    title: string;
    authorId: string;
  };
}

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/");
  }

  const user = session.user;
  const userRole = user.role || "COACH";
  const isSuperCoach = userRole === "SUPER_COACH";

  // --- DATA FETCHING ---

  // 1. Platform Stats (Super Coach)
  let platformStats = null;
  let masterPerformances: MasterPerformance[] = [];
  let studentMonitoring: StudentMonitoringItem[] = [];

  if (isSuperCoach) {
    const [totalUsers, totalMateri, totalSubmissions, approvedSubmissions] =
      await Promise.all([
        prisma.user.count(),
        prisma.materi.count(),
        prisma.submission.count(),
        prisma.submission.findMany({
          where: { status: "APPROVED" },
          select: {
            scorePemahaman: true,
            scoreSikap: true,
            scoreProblemSolving: true,
          },
        }),
      ]);

    const globalAvg =
      approvedSubmissions.length > 0
        ? Math.round(
            approvedSubmissions.reduce(
              (acc, s) =>
                acc +
                ((s.scorePemahaman || 0) +
                  (s.scoreSikap || 0) +
                  (s.scoreProblemSolving || 0)) /
                  3,
              0
            ) / approvedSubmissions.length
          )
        : 0;

    platformStats = { totalUsers, totalMateri, totalSubmissions, globalAvg };

    masterPerformances = (await prisma.user.findMany({
      where: { role: "MASTER_COACH" },
      select: {
        id: true,
        name: true,
        email: true,
        _count: {
          select: {
            materi: true,
            approvals: { where: { status: "APPROVED" } },
          },
        },
      },
      orderBy: { materi: { _count: "desc" } },
      take: 5,
    })) as MasterPerformance[];

    const allTasks = await prisma.task.findMany({
      include: { materi: { select: { authorId: true } } },
    });
    const students = await prisma.user.findMany({
      where: { role: { not: "SUPER_COACH" } },
      include: {
        submissions: { select: { taskId: true } },
        coachAssignments: { select: { materiId: true } },
      },
    });

    studentMonitoring = students
      .map((u) => {
        const submittedIds = new Set(u.submissions.map((s) => s.taskId));
        const assignedMateriIds = new Set(
          u.coachAssignments.map((a) => a.materiId)
        );
        const pending = allTasks.filter((task) => {
          if (submittedIds.has(task.id)) return false;
          const isAuthor = task.materi.authorId === u.id;
          const isAssigned = assignedMateriIds.has(task.materiId);
          if (isAuthor) return task.level === "MASTER_COACH";
          if (isAssigned) return task.level === "COACH";
          return task.level === "STUDENT";
        }).length;
        return {
          id: u.id,
          name: u.name,
          email: u.email,
          pendingCount: pending,
        };
      })
      .filter((s) => s.pendingCount > 0)
      .sort((a, b) => b.pendingCount - a.pendingCount);
  }

  // 2. Personal Focus (Coaches)
  let authoredMateri: AuthoredMateri[] = [];
  let assignedCoaching: AssignedCoaching[] = [];
  let pendingTasks: PendingTask[] = [];
  let averageScore = 0;
  let avgPemahaman = 0,
    avgSikap = 0,
    avgSolving = 0;
  let personalSubmissionCount = 0;

  if (!isSuperCoach) {
    authoredMateri = await prisma.materi.findMany({
      where: { authorId: user.id },
      select: {
        id: true,
        title: true,
        category: true,
        _count: { select: { tasks: true, assignedCoaches: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    assignedCoaching = await prisma.materiCoach.findMany({
      where: { coachId: user.id },
      include: {
        materi: {
          select: {
            id: true,
            title: true,
            category: true,
            author: { select: { name: true } },
            _count: { select: { tasks: true } },
          },
        },
      },
      orderBy: { assignedAt: "desc" },
    });

    const submissions = await prisma.submission.findMany({
      where: { userId: user.id, status: "APPROVED" },
      select: {
        scorePemahaman: true,
        scoreSikap: true,
        scoreProblemSolving: true,
      },
    });
    personalSubmissionCount = submissions.length;

    if (personalSubmissionCount > 0) {
      avgPemahaman = Math.round(
        submissions.reduce(
          (acc: number, s) => acc + (s.scorePemahaman || 0),
          0
        ) / personalSubmissionCount
      );
      avgSikap = Math.round(
        submissions.reduce((acc: number, s) => acc + (s.scoreSikap || 0), 0) /
          personalSubmissionCount
      );
      avgSolving = Math.round(
        submissions.reduce(
          (acc: number, s) => acc + (s.scoreProblemSolving || 0),
          0
        ) / personalSubmissionCount
      );
      averageScore = Math.round((avgPemahaman + avgSikap + avgSolving) / 3);
    }

    const assignedMateriIds = new Set(
      assignedCoaching.map((ac) => ac.materiId)
    );
    const authoredMateriIds = new Set(authoredMateri.map((m) => m.id));

    const relevantTasks = await prisma.task.findMany({
      where: {
        OR: [
          { level: "STUDENT" },
          { level: "COACH", materiId: { in: Array.from(assignedMateriIds) } },
          {
            level: "MASTER_COACH",
            materiId: { in: Array.from(authoredMateriIds) },
          },
        ],
      },
      include: {
        materi: { select: { id: true, title: true, authorId: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    const userSubmissions = await prisma.submission.findMany({
      where: { userId: user.id },
      select: { taskId: true },
    });
    const subIds = new Set(userSubmissions.map((s) => s.taskId));
    pendingTasks = relevantTasks.filter((t) => {
      if (subIds.has(t.id)) return false;
      const isAuthor = authoredMateriIds.has(t.materiId);
      const isAssigned = assignedMateriIds.has(t.materiId);
      if (isAuthor) return t.level === "MASTER_COACH";
      if (isAssigned) return t.level === "COACH";
      return t.level === "STUDENT";
    });
  }

  // Date
  const dateStr = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 text-ink min-h-screen">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 animate-in fade-in slide-in-from-top-4 duration-700">
        <div>
          <h1 className="text-4xl md:text-5xl font-lora font-medium">
            Welcome,{" "}
            <span className="text-blue font-bold">
              {user.name}
            </span>
          </h1>
          <div className="flex items-center gap-3 mt-3">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border uppercase tracking-wide ${
                isSuperCoach
                  ? "bg-red-100 text-red-700 border-red-200"
                  : "bg-blue/10 text-blue border-blue/20"
              }`}
            >
              <ShieldCheck className="w-3 h-3" /> {userRole.replace("_", " ")}
            </span>
            <span className="text-ash text-sm flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {dateStr}
            </span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
        {isSuperCoach ? (
          <>
            <StatCard
              label="Active Users"
              value={platformStats?.totalUsers || 0}
              icon={User}
            />
            <StatCard
              label="Library Materials"
              value={platformStats?.totalMateri || 0}
              icon={BookOpen}
            />
            <StatCard
              label="Global Mastery"
              value={platformStats?.globalAvg + "%"}
              icon={Activity}
            />
            <StatCard
              label="Platform Interactions"
              value={platformStats?.totalSubmissions || 0}
              icon={TrendingUp}
              variant="navy"
            />
          </>
        ) : (
          <>
            <StatCard
              label="Assigned Projects"
              value={assignedCoaching.length}
              icon={Briefcase}
            />
            <StatCard
              label="Tasks Done"
              value={personalSubmissionCount}
              icon={CheckCircle2}
            />
            <StatCard
              label="Avg Score"
              value={averageScore}
              icon={TrendingUp}
              suffix="/ 100"
            />
            <StatCard
              label="Pending Tasks"
              value={pendingTasks.length}
              icon={AlertCircle}
              variant="navy"
            />
          </>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6 animate-in fade-in slide-in-from-left-4 duration-700 delay-200">
          {isSuperCoach ? (
            <div className="bg-white dark:bg-charcoal p-8 rounded-3xl border border-pearl dark:border-shadow shadow-md h-full">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-xl font-bold flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-purple-600" />
                    Master Coach Performance
                  </h2>
                  <p className="text-ash text-sm">
                    Pemantauan produktivitas instruktur platform
                  </p>
                </div>
                <Link
                  href="/dashboard/coaches"
                  className="text-blue text-sm font-medium hover:underline"
                >
                  View All
                </Link>
              </div>
              <div className="space-y-4">
                {masterPerformances.map((mc) => (
                  <div
                    key={mc.id}
                    className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl border border-pearl dark:border-shadow hover:border-purple-200 transition-all group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                          {mc.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-bold uppercase group-hover:text-purple-600 transition-colors">
                            {mc.name}
                          </h4>
                          <p className="text-xs text-ash">{mc.email}</p>
                        </div>
                      </div>
                      <div className="flex gap-8 text-right">
                        <div>
                          <p className="text-[10px] text-ash font-bold uppercase">
                            Materi
                          </p>
                          <p className="text-lg font-orbitron">
                            {mc._count.materi}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] text-ash font-bold uppercase">
                            Approvals
                          </p>
                          <p className="text-lg font-orbitron text-green-600">
                            {mc._count.approvals}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="bg-white dark:bg-charcoal p-8 rounded-3xl border border-pearl dark:border-shadow shadow-md">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-xl font-bold flex items-center gap-2">
                      <Activity className="w-5 h-5 text-blue" />
                      Learning Progress
                    </h2>
                    <p className="text-ash text-sm">
                      Rata-rata nilai tugas Anda
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-bold text-blue">
                      {averageScore}%
                    </span>
                  </div>
                </div>
                <div className="h-4 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-linear-to-r from-blue to-purple-500 transition-all duration-1000"
                    style={{ width: `${averageScore}%` }}
                  />
                </div>
                <div className="mt-6 grid grid-cols-3 gap-4">
                  {[
                    { label: "Pemahaman", val: avgPemahaman },
                    { label: "Sikap", val: avgSikap },
                    { label: "Solving", val: avgSolving },
                  ].map((s, i) => (
                    <div key={i} className="space-y-1">
                      <span className="text-xs text-ash uppercase font-medium">
                        {s.label}
                      </span>
                      <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue/60"
                          style={{ width: `${s.val}%` }}
                        />
                      </div>
                      <p className="text-xs font-bold text-right">{s.val}%</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-charcoal p-6 rounded-3xl border border-pearl shadow-sm">
                  <h3 className="font-bold mb-4 flex items-center gap-2 text-purple-600">
                    <ShieldCheck className="w-4 h-4" />
                    Authored Materi
                  </h3>
                  <div className="space-y-3">
                    {authoredMateri.map((m) => (
                      <Link
                        href={`/dashboard/materi/${m.id}`}
                        key={m.id}
                        className="block p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border hover:border-purple-200 transition-colors"
                      >
                        <h4 className="font-semibold text-xs line-clamp-1">
                          {m.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="bg-white dark:bg-charcoal p-6 rounded-3xl border border-pearl shadow-sm">
                  <h3 className="font-bold mb-4 flex items-center gap-2 text-blue">
                    <User className="w-4 h-4" />
                    Assigned Classes
                  </h3>
                  <div className="space-y-3">
                    {assignedCoaching.map((ac) => (
                      <Link
                        href={`/dashboard/materi/${ac.materi.id}`}
                        key={ac.id}
                        className="block p-3 rounded-xl bg-gray-50 dark:bg-gray-900 border hover:border-blue-200 transition-colors"
                      >
                        <h4 className="font-semibold text-xs line-clamp-1">
                          {ac.materi.title}
                        </h4>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="lg:col-span-1 animate-in fade-in slide-in-from-right-4 duration-700 delay-300">
          <div className="bg-charcoal text-white p-6 rounded-3xl shadow-xl h-full flex flex-col relative overflow-hidden">
            <div className="flex justify-between items-center mb-6 relative z-10">
              <h2 className="text-xl font-bold">
                {isSuperCoach ? "Student Monitoring" : "Upcoming Tasks"}
              </h2>
              <div className="bg-white/10 px-3 py-1 rounded-full text-xs">
                {isSuperCoach ? studentMonitoring.length : pendingTasks.length}{" "}
                Active
              </div>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-1 relative z-10">
              {isSuperCoach
                ? studentMonitoring.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue/20 flex items-center justify-center text-blue font-bold shrink-0">
                        {s.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">
                          {s.name}
                        </h4>
                        <p className="text-xs text-ash truncate">{s.email}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-orange font-orbitron font-bold">
                          {s.pendingCount}
                        </span>
                        <p className="text-[8px] text-ash uppercase">Pending</p>
                      </div>
                    </div>
                  ))
                : pendingTasks.map((t) => (
                    <Link
                      href={`/dashboard/materi/${t.materiId}`}
                      key={t.id}
                      className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 border border-transparent hover:border-white/10 transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-orange shrink-0" />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">
                          {t.title}
                        </h4>
                        <p className="text-xs text-ash truncate">
                          {t.materi.title}
                        </p>
                      </div>
                    </Link>
                  ))}
            </div>
            <div className="mt-6 pt-6 border-t border-white/10 relative z-10">
              <Link
                href={isSuperCoach ? "/dashboard/coaches" : "/dashboard/materi"}
                className="block w-full py-3 rounded-xl bg-blue hover:bg-blue-600 transition-colors text-center text-sm font-semibold shadow-lg shadow-blue/20"
              >
                {isSuperCoach ? "Manage Team" : "View Library"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
  variant = "white",
  suffix = "",
}: {
  label: string;
  value: string | number;
  icon: React.ElementType;
  variant?: "white" | "navy";
  suffix?: string;
}) {
  if (variant === "navy") {
    return (
      <div className="bg-navy p-5 rounded-3xl border border-navy shadow-sm flex flex-col justify-between h-32 relative overflow-hidden text-white">
        <div className="absolute right-0 top-0 p-4 opacity-10">
          <Icon className="w-16 h-16" />
        </div>
        <span className="text-blue-200 font-medium text-sm">{label}</span>
        <span className="text-4xl font-orbitron">{value}</span>
      </div>
    );
  }
  return (
    <div className="bg-white dark:bg-charcoal p-5 rounded-3xl border border-pearl dark:border-shadow shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group">
      <div className="absolute right-0 top-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Icon className="w-16 h-16" />
      </div>
      <span className="text-ash font-medium text-sm">{label}</span>
      <div className="flex items-end gap-1">
        <span className="text-4xl font-orbitron text-ink dark:text-crystal">
          {value}
        </span>
        {suffix && (
          <span className="text-xs text-green-500 mb-1.5 font-bold">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}
