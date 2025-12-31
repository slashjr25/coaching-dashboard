import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { Inter, Lora, Orbitron } from "next/font/google";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { auth } from "@/lib/auth";
import "@/app/globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";

  // Server-side authentication check
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/");
  }

  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      className="bg-pearl font-sans text-ink"
    >
      <AppSidebar />
      <SidebarTrigger className="group-data-[collapsible=icon]:hidden text-ash hover:text-ink mt-3 bg-crystal" />
      <main
        className={`${inter.className} ${lora.variable} ${orbitron.variable} w-full bg-pearl text-ink`}
      >
        {children}
      </main>
    </SidebarProvider>
  );
}
