"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { LockKeyhole, GraduationCap } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("Email atau password salah.");
      setLoading(false);
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();

    if (!profile || !["admin", "editor"].includes(profile.role)) {
      await supabase.auth.signOut();
      setError("Akun tidak memiliki akses administrator.");
      setLoading(false);
      return;
    }

    router.push("/admin/dashboard");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-green-50 p-5">
      <div className="w-full max-w-md rounded-3xl bg-white p-9 shadow-xl">
        <Link href="/" className="text-sm text-green-700">
          ← Kembali ke Website
        </Link>

        <div className="my-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-700 text-white">
            <GraduationCap size={36} />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-green-950">
            Admin SMA Indonesia
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Masuk ke dashboard administrator
          </p>
        </div>

        <form onSubmit={login} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-semibold">
              Email Administrator
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border p-3"
              placeholder="admin@sekolah.sch.id"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border p-3"
              placeholder="Masukkan password"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-600"
            >
              {error}
            </p>
          )}

          <button
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 py-4 font-bold text-white disabled:opacity-50"
          >
            <LockKeyhole size={18} />
            {loading ? "Memproses..." : "Login Admin"}
          </button>
        </form>
      </div>
    </main>
  );
}
