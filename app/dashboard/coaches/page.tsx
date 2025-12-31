"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, ShieldCheck, User, Users } from "lucide-react";

interface UserData {
  id: string;
  name: string;
  email: string;
  image: string | null;
  role: "COACH" | "MASTER_COACH";
  _count: {
    submissions: number;
    materi: number;
  };
}

export default function CoachesPage() {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const [users, setUsers] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    if (!isPending && !session) {
      router.push("/login");
    } else if (session && session.user.role !== "SUPER_COACH") {
      router.push("/dashboard");
    }
  }, [session, isPending, router]);

  const fetchUsers = async () => {
    try {
      const res = await fetch("/api/admin/users");
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (session?.user?.role === "SUPER_COACH") {
      fetchUsers();
    }
  }, [session]);

  const handleRoleUpdate = async (userId: string, newRole: string) => {
    if (
      !confirm(
        `Are you sure you want to change this user's role to ${newRole.replace(
          "_",
          " "
        )}?`
      )
    )
      return;

    setActionLoading(userId);
    try {
      const res = await fetch(`/api/admin/users/${userId}/role`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });

      if (res.ok) {
        // Optimistic update
        setUsers(
          users.map((u) =>
            u.id === userId
              ? { ...u, role: newRole as "COACH" | "MASTER_COACH" }
              : u
          )
        );
      } else {
        alert("Failed to update role");
      }
    } catch (error) {
      console.error("Error updating role:", error);
      alert("An error occurred");
    } finally {
      setActionLoading(null);
    }
  };

  if (isPending || !session || session.user.role !== "SUPER_COACH") {
    return null; // Or loading spinner handled by layout/useEffect
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-ink dark:text-crystal flex items-center gap-3">
          <Users className="w-8 h-8 text-blue" />
          Kelola Tim Coaching
        </h1>
        <p className="text-ash mt-2 text-lg">
          Atur peran dan akses anggota tim Anda.
        </p>
      </div>

      <div className="bg-white dark:bg-charcoal rounded-2xl shadow-lg border border-pearl dark:border-shadow overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-gray-50 dark:bg-charcoal/50">
              <TableHead className="w-[300px]">User</TableHead>
              <TableHead>Role Saat Ini</TableHead>
              <TableHead>Statistik</TableHead>
              <TableHead className="text-right">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center text-ash">
                  Memuat data...
                </TableCell>
              </TableRow>
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center text-ash">
                  Belum ada coach yang terdaftar.
                </TableCell>
              </TableRow>
            ) : (
              users.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue/10 flex items-center justify-center text-blue font-bold text-lg">
                        {user.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={user.image}
                            alt={user.name}
                            className="w-full h-full rounded-full object-cover"
                          />
                        ) : (
                          user.name.charAt(0).toUpperCase()
                        )}
                      </div>
                      <div>
                        <div className="font-semibold text-ink dark:text-crystal">
                          {user.name}
                        </div>
                        <div className="text-xs text-ash">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                        user.role === "MASTER_COACH"
                          ? "bg-purple-100 text-purple-700 border-purple-200"
                          : "bg-blue/10 text-blue border-blue/20"
                      }`}
                    >
                      {user.role === "MASTER_COACH" ? (
                        <ShieldCheck className="w-3 h-3" />
                      ) : (
                        <User className="w-3 h-3" />
                      )}
                      {user.role.replace("_", " ")}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-4 text-sm text-ash">
                      <div
                        title="Materi Dibuat"
                        className="flex items-center gap-1"
                      >
                        <span className="font-semibold text-ink dark:text-crystal">
                          {user._count.materi}
                        </span>{" "}
                        Materi
                      </div>
                      <div
                        title="Tugas Diselesaikan"
                        className="flex items-center gap-1"
                      >
                        <span className="font-semibold text-ink dark:text-crystal">
                          {user._count.submissions}
                        </span>{" "}
                        Tugas
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={actionLoading === user.id}
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        {user.role === "COACH" ? (
                          <DropdownMenuItem
                            onClick={() =>
                              handleRoleUpdate(user.id, "MASTER_COACH")
                            }
                            className="text-purple-600"
                          >
                            <ShieldCheck className="w-4 h-4 mr-2" />
                            Promote to Master Coach
                          </DropdownMenuItem>
                        ) : (
                          <DropdownMenuItem
                            onClick={() => handleRoleUpdate(user.id, "COACH")}
                          >
                            <User className="w-4 h-4 mr-2" />
                            Demote to Coach
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
