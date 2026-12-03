"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Newspaper,
  Images,
  ClipboardList,
  LogOut,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AdminSidebar() {
  const router = useRouter();

  const menus = [
    [LayoutDashboard, "Dashboard", "/admin/dashboard"],
    [GraduationCap, "Data Guru", "/admin/dashboard?tab=guru"],
    [Users, "Data Siswa", "/admin/dashboard?tab=siswa"],
    [Newspaper, "Berita", "/admin/dashboard?tab=berita"],
    [Images, "Galeri", "/admin/dashboard?tab=galeri"],
    [ClipboardList, "Pendaftar PPDB", "/admin/dashboard?tab=ppdb"],
  ] as const;

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  return (
    <aside className="flex w-full flex-col bg-green-950 p-5 text-white md:min-h-screen md:w-64">
      <h2 className="mb-8 text-xl font-extrabold">SMA ADMIN</h2>

      <nav className="flex flex-wrap gap-2 md:flex-col">
        {menus.map(([Icon, label, href]) => (
          <Link
            key={label}
            href={href}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm hover:bg-green-800"
          >
            <Icon size={19} />
            {label}
          </Link>
        ))}
      </nav>

      <button
        onClick={logout}
        className="cursor-pointer mt-8 flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-200 hover:bg-red-900 md:mt-auto"
      >
        <LogOut size={19} />
        Keluar
      </button>
    </aside>
  );
}
