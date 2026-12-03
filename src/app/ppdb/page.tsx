"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

export default function PPDB() {
  const [form, setForm] = useState({
    nama: "",
    nisn: "",
    asal_sekolah: "",
    jenis_kelamin: "",
    tanggal_lahir: "",
    alamat: "",
    no_hp: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  function update(key: string, value: string) {
    setForm((old) => ({ ...old, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.from("ppdb").insert([form]);

    setLoading(false);

    if (error) {
      setMessage("Pendaftaran gagal: " + error.message);
    } else {
      setMessage("Pendaftaran berhasil! Data Anda telah tersimpan.");
      setForm({
        nama: "",
        nisn: "",
        asal_sekolah: "",
        jenis_kelamin: "",
        tanggal_lahir: "",
        alamat: "",
        no_hp: "",
      });
    }
  }

  const fields = [
    ["nama", "Nama Lengkap", "text"],
    ["nisn", "NISN", "text"],
    ["asal_sekolah", "Asal Sekolah", "text"],
    ["tanggal_lahir", "Tanggal Lahir", "date"],
    ["no_hp", "Nomor WhatsApp", "tel"],
  ];

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-green-50 px-5 py-16">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-7 shadow-lg md:p-10">
          <div className="text-center">
            <p className="font-bold text-green-700">PENERIMAAN SISWA BARU</p>
            <h1 className="mt-3 text-3xl font-extrabold text-green-950">
              Formulir PPDB Online
            </h1>
            <p className="mt-3 text-sm text-gray-500">
              Silakan isi data calon peserta didik dengan benar.
            </p>
          </div>

          <form onSubmit={submit} className="mt-9 space-y-5">
            {fields.map(([key, label, type]) => (
              <div key={key}>
                <label className="mb-2 block text-sm font-semibold">
                  {label}
                </label>
                <input
                  type={type}
                  required
                  value={form[key as keyof typeof form]}
                  onChange={(e) => update(key, e.target.value)}
                  className="w-full rounded-xl border p-3 outline-none focus:border-green-600"
                />
              </div>
            ))}

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Jenis Kelamin
              </label>
              <select
                required
                value={form.jenis_kelamin}
                onChange={(e) => update("jenis_kelamin", e.target.value)}
                className="w-full rounded-xl border bg-white p-3"
              >
                <option value="">Pilih jenis kelamin</option>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Alamat Lengkap
              </label>
              <textarea
                required
                value={form.alamat}
                onChange={(e) => update("alamat", e.target.value)}
                className="w-full rounded-xl border p-3"
                rows={4}
              />
            </div>

            {message && (
              <div
                role="status"
                className="rounded-xl bg-green-50 p-4 text-sm text-green-800"
              >
                {message}
              </div>
            )}

            <button
              disabled={loading}
              className="cursor-pointer w-full rounded-xl bg-green-700 py-4 font-bold text-white hover:bg-green-800 disabled:opacity-50"
            >
              {loading ? "Mengirim..." : "Kirim Pendaftaran"}
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
