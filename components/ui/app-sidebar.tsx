"use client";
import {
  CalendarDays,
  Home,
  BookOpen,
  BookUp,
  ChevronDown,
  User2,
  LogOut,
  ClipboardList,
  Users,
} from "lucide-react";
import { useSession, signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

// Menu items.
const items = [
  {
    title: "Home",
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "List Materi",
    url: "/dashboard/materi",
    icon: BookOpen,
  },
  {
    title: "Timeline Pembelajaran",
    url: "/dashboard/timeline",
    icon: CalendarDays,
  },
  {
    title: "Daftar Nilai",
    url: "/dashboard/nilai",
    icon: ClipboardList,
  },
];

export function AppSidebar() {
  const { data: session } = useSession();
  const router = useRouter();
  const handleSignOut = async () => {
    await signOut();
    router.push("/login");
  };

  const menuItems = [
    ...items,
    ...(session?.user?.role === "SUPER_COACH" ||
    session?.user?.role === "MASTER_COACH"
      ? [
          {
            title: "Buat Materi",
            url: "/dashboard/create-materi",
            icon: BookUp,
          },
        ]
      : []),
    ...(session?.user?.role === "SUPER_COACH"
      ? [
          {
            title: "Kelola Tim",
            url: "/dashboard/coaches",
            icon: Users,
          },
        ]
      : []),
  ];

  return (
    <Sidebar collapsible="icon" variant="floating">
      <SidebarHeader>
        <div className="flex items-center justify-between px-1 py-2">
          <div className="flex items-center gap-2 font-bold text-xl text-ink group-data-[collapsible=icon]:hidden transition-all">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue text-white shadow-sm">
              <BookOpen className="h-5 w-5" />
            </div>
            <span>Coaching</span>
          </div>
          {/* Logo icon shown when collapsed */}
          <div className="hidden group-data-[collapsible=icon]:flex h-8 w-8 items-center justify-center rounded-lg bg-blue text-white shadow-sm mx-auto">
            <BookOpen className="h-4 w-4" />
          </div>
          
        </div>

        {/* User Account - Moved to Top */}
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  size="lg"
                  className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground transition-all"
                >
                  <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
                    {session?.user.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={session.user.image}
                        alt={session.user.name}
                        className="size-8 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center rounded-lg bg-lavender text-white font-bold shadow-inner">
                        {session?.user.name ? (
                          session.user.name.charAt(0).toUpperCase()
                        ) : (
                          <User2 className="h-4 w-4" />
                        )}
                      </div>
                    )}
                  </div>
                  <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
                    <span className="truncate font-semibold text-ink">
                      {session?.user.name}
                    </span>
                    <span className="truncate text-xs text-ash">
                      {session?.user.email}
                    </span>
                  </div>
                  <ChevronDown className="ml-auto size-4 text-ash group-data-[collapsible=icon]:hidden" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg bg-white dark:bg-charcoal border border-pearl dark:border-shadow shadow-xl backdrop-blur-md"
                side="bottom"
                align="end"
                sideOffset={4}
              >
                <div className="flex items-center gap-3 rounded-lg p-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-lavender text-white font-bold">
                    {session?.user.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col overflow-hidden">
                    <span className="truncate text-sm font-semibold text-ink dark:text-crystal">
                      {session?.user.name}
                    </span>
                    <span className="truncate text-xs text-ash">
                      {session?.user.email}
                    </span>
                  </div>
                </div>
                <div className="my-1 h-px bg-pearl dark:border-shadow" />
                <DropdownMenuItem
                  onClick={() => router.push("/dashboard/profile")}
                  className="cursor-pointer gap-2 rounded-lg px-2 py-2 text-ash focus:bg-navy/5 focus:text-navy hover:text-ink"
                >
                  <User2 className="h-4 w-4" />
                  <span className="font-medium">Profile</span>
                </DropdownMenuItem>
                <div className="my-1 h-px bg-pearl dark:border-shadow" />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="cursor-pointer gap-2 rounded-lg px-2 py-2 text-orange focus:bg-orange/10 focus:text-orange hover:text-red-500"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="font-medium">Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden text-xs font-bold uppercase tracking-wider text-ash/80 mt-2">
            Menu Utama
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.title}
                    size="default"
                    className="hover:bg-blue/5 hover:text-blue transition-colors"
                  >
                    <a href={item.url} className="font-medium">
                      <item.icon className="text-ash group-hover:text-blue" />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="hidden">
        {/* Footer content moved to header */}
      </SidebarFooter>
    </Sidebar>
  );
}
