import React from "react";
import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth";
import AdminWorkspace from "@/components/admin/AdminWorkspace";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Dashboard Admin PPID Pelaksana Bapenda",
};

export default async function AdminDashboardPage() {
  const session = await getCurrentSession();
  if (!session) {
    redirect("/admin/login");
  }
  return <AdminWorkspace session={session} />;
}
