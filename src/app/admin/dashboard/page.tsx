"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import AdminSidebar from "@/components/AdminSidebar";
import { supabase } from "@/lib/supabase";
import {
  Users,
  GraduationCap,
  Newspaper,
  ClipboardList,
  Plus,
  Trash2,
} from "lucide-react";

type Row = Record<string, any>;

const config: Record<
  string,
  {
    title: string;
    fields: { key: string; label: string }[];
  }
> = {
  guru: {
    title: "Data Guru",
    fields: [
      { key: "nama", label: "Nama Guru" },
      { key: "nip", label: "NIP" },
      { key: "jabatan", label: "Jabatan" },
      { key: "mapel", label: "Mata Pelajaran" },
    ],
  },
  siswa: {
    title: "Data Siswa",
    fields: [
      { key: "nama", label: "Nama Siswa" },
      { key: "nis", label: "NIS" },
      { key: "kelas", label: "Kelas" },
      { key: "jurusan", label: "Jurusan" },
    ],
  },
  berita: {
    title: "Berita dan Pengumuman",
    fields: [
      { key: "judul", label: "Judul Berita" },
      { key: "kategori", label: "Kategori" },
      { key: "gambar", label: "URL Gambar" },
      { key: "isi", label: "Isi Berita" },
    ],
  },
  galeri: {
    title: "Galeri Foto",
    fields: [
      { key: "judul", label: "Judul Foto" },
      { key: "gambar", label: "URL Foto" },
    ],
  },
};

function DashboardContent() {
  const router = useRouter();
  const params = useSearchParams();
  const tab = params.get("tab") || "dashboard";

  const [user, setUser] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [counts, setCounts] = useState({
    guru: 0,
    siswa: 0,
    berita: 0,
    ppdb: 0,
  });
  const [form, setForm] = useState<Row>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    const { data: auth } = await supabase.auth.getUser();

    if (!auth.user) {
      router.replace("/admin/login");
      return;
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", auth.user.id)
      .single();

    if (!profile || !["admin", "editor"].includes(profile.role)) {
      await supabase.auth.signOut();
      router.replace("/admin/login");
      return;
    }

    setUser(auth.user.email || "");

    const tables = ["guru", "siswa", "berita", "ppdb"];

    const results = await Promise.all(
      tables.map((table) =>
        supabase.from(table).select("*", { count: "exact", head: true }),
      ),
    );

    setCounts({
      guru: results[0].count || 0,
      siswa: results[1].count || 0,
      berita: results[2].count || 0,
      ppdb: results[3].count || 0,
    });

    if (config[tab] || tab === "ppdb") {
      const { data, error } = await supabase
        .from(tab)
        .select("*")
        .order("created_at", { ascending: false });

      if (error) setError(error.message);
      setRows(data || []);
    } else {
      setRows([]);
    }

    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [tab]);

  async function addData(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const { error } = await supabase.from(tab).insert([form]);

    if (error) {
      setError(error.message);
      return;
    }

    setForm({});
    load();
  }

  async function removeData(id: number) {
    if (!confirm("Yakin ingin menghapus data ini?")) return;

    const { error } = await supabase.from(tab).delete().eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    load();
  }

  async function updateStatus(id: number, status: string) {
    const { error } = await supabase
      .from("ppdb")
      .update({ status })
      .eq("id", id);

    if (error) setError(error.message);
    else load();
  }

  const cards = [
    [Users, "Total Guru", counts.guru],
    [GraduationCap, "Total Siswa", counts.siswa],
    [Newspaper, "Total Berita", counts.berita],
    [ClipboardList, "Pendaftar PPDB", counts.ppdb],
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50 md:flex">
      <AdminSidebar />

      <main className="min-w-0 flex-1 p-5 md:p-9">
        <header className="mb-9 flex flex-wrap justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-green-950">
              {config[tab]?.title || "Dashboard Administrator"}
            </h1>
            <p className="mt-2 text-sm text-gray-500">Selamat datang, {user}</p>
          </div>
          <span className="h-fit rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-800">
            Administrator
          </span>
        </header>

        {loading ? (
          <p>Memuat data...</p>
        ) : (
          <>
            {tab === "dashboard" && (
              <>
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                  {cards.map(([Icon, label, value]) => (
                    <div
                      key={label}
                      className="rounded-2xl bg-white p-6 shadow-sm"
                    >
                      <Icon className="text-green-700" size={30} />
                      <p className="mt-5 text-sm text-gray-500">{label}</p>
                      <h2 className="mt-1 text-3xl font-extrabold text-green-950">
                        {value}
                      </h2>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl bg-white p-7 shadow-sm">
                  <h2 className="text-xl font-bold text-green-950">
                    Selamat Datang di Dashboard
                  </h2>
                  <p className="mt-3 leading-7 text-gray-600">
                    Gunakan menu di sebelah kiri untuk mengelola data guru,
                    siswa, berita, galeri, dan pendaftaran peserta didik baru.
                  </p>
                </div>
              </>
            )}

            {config[tab] && (
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-xl font-bold text-green-950">
                  Tambah {config[tab].title}
                </h2>

                <form onSubmit={addData} className="grid gap-4 md:grid-cols-2">
                  {config[tab].fields.map((field) => (
                    <div
                      key={field.key}
                      className={field.key === "isi" ? "md:col-span-2" : ""}
                    >
                      <label className="mb-2 block text-sm font-semibold">
                        {field.label}
                      </label>
                      {field.key === "isi" ? (
                        <textarea
                          required
                          rows={4}
                          value={form[field.key] || ""}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              [field.key]: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border p-3"
                        />
                      ) : (
                        <input
                          required={
                            field.key !== "nip" && field.key !== "gambar"
                          }
                          value={form[field.key] || ""}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              [field.key]: e.target.value,
                            })
                          }
                          className="w-full rounded-xl border p-3"
                        />
                      )}
                    </div>
                  ))}

                  <button className="flex items-center justify-center gap-2 rounded-xl bg-green-700 p-3 font-bold text-white md:col-span-2">
                    <Plus size={18} /> Simpan Data
                  </button>
                </form>

                <h2 className="mb-5 mt-10 text-xl font-bold">Daftar Data</h2>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-green-50">
                      <tr>
                        <th className="p-3">Nama / Judul</th>
                        <th className="p-3">Informasi</th>
                        <th className="p-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((row) => (
                        <tr key={row.id} className="border-b">
                          <td className="p-3 font-semibold">
                            {row.nama || row.judul}
                          </td>
                          <td className="p-3">
                            {row.kelas ||
                              row.mapel ||
                              row.kategori ||
                              row.nis ||
                              "-"}
                          </td>
                          <td className="p-3">
                            <button
                              onClick={() => removeData(row.id)}
                              className="text-red-600"
                              aria-label="Hapus data"
                            >
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {tab === "ppdb" && (
              <div className="overflow-x-auto rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="mb-5 text-xl font-bold text-green-950">
                  Daftar Calon Siswa
                </h2>
                <table className="w-full text-left text-sm">
                  <thead className="bg-green-50">
                    <tr>
                      <th className="p-3">Nama</th>
                      <th className="p-3">NISN</th>
                      <th className="p-3">Asal Sekolah</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.id} className="border-b">
                        <td className="p-3 font-semibold">{row.nama}</td>
                        <td className="p-3">{row.nisn}</td>
                        <td className="p-3">{row.asal_sekolah}</td>
                        <td className="p-3">{row.status}</td>
                        <td className="p-3">
                          <select
                            value={row.status}
                            onChange={(e) =>
                              updateStatus(row.id, e.target.value)
                            }
                            className="rounded-lg border p-2"
                          >
                            <option value="Menunggu">Menunggu</option>
                            <option value="Diterima">Diterima</option>
                            <option value="Ditolak">Ditolak</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {rows.length === 0 && (
                  <p className="py-8 text-center text-gray-500">
                    Belum ada pendaftar.
                  </p>
                )}
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </p>
            )}
          </>
        )}
      </main>
    </div>
  );
}
export default function Dashboard() {
  return (
    <Suspense fallback={<div className="p-10">Memuat dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
