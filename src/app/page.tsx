import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  Users,
  BookOpen,
  Award,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

export default async function Home() {
  "use cache";
  const { data: berita } = await supabase
    .from("berita")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  const stats = [
    [Users, "850+", "Siswa Aktif"],
    [GraduationCap, "45+", "Guru"],
    [BookOpen, "24+", "Ruang Kelas"],
    [Award, "30+", "Prestasi"],
  ] as const;

  return (
    <>
      <Navbar />

      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-green-950 text-white">
        <Image
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1800"
          alt="Gedung sekolah"
          fill
          priority
          unoptimized
          className="object-cover opacity-30"
        />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24">
          <span className="rounded-full bg-green-700 px-5 py-2 text-sm">
            Selamat Datang di Website Resmi
          </span>

          <h1 className="mt-8 max-w-3xl text-5xl font-extrabold leading-tight md:text-7xl">
            SMA INDONESIA
            <span className="block text-green-400">Sekolah Masa Depan</span>
          </h1>

          <p className="mt-6 max-w-xl leading-8 text-green-100">
            Membangun generasi cerdas, berkarakter, kreatif, dan berprestasi
            melalui pendidikan berkualitas.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/profil"
              className="rounded-full bg-white px-7 py-4 font-bold text-green-900"
            >
              Jelajahi Sekolah
            </Link>
            <Link
              href="/ppdb"
              className="rounded-full bg-green-600 px-7 py-4 font-bold text-white"
            >
              Pendaftaran PPDB
            </Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-10 grid max-w-6xl grid-cols-2 gap-4 px-6 md:grid-cols-4">
        {stats.map(([Icon, value, label]) => (
          <div
            key={label}
            className="rounded-2xl bg-white p-6 text-center shadow-lg"
          >
            <Icon className="mx-auto mb-3 text-green-700" size={30} />
            <h2 className="text-3xl font-extrabold text-green-900">{value}</h2>
            <p className="mt-2 text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-28 md:grid-cols-2">
        <div>
          <p className="font-bold uppercase tracking-widest text-green-700">
            Profil Sekolah
          </p>
          <h2 className="mt-4 text-4xl font-extrabold text-green-950">
            Pendidikan Berkualitas untuk Masa Depan
          </h2>
          <p className="mt-6 leading-8 text-gray-600">
            SMA Indonesia adalah sekolah yang mengutamakan kualitas pendidikan,
            pengembangan karakter, dan potensi setiap peserta didik.
          </p>
          <Link
            href="/profil"
            className="mt-7 inline-flex items-center gap-2 font-bold text-green-700"
          >
            Selengkapnya <ArrowRight size={18} />
          </Link>
        </div>

        <Image
          src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1000"
          alt="Lingkungan sekolah"
          width={800}
          height={550}
          unoptimized
          className="h-80 w-full rounded-3xl object-cover"
        />
      </section>

      <section className="bg-green-50 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-bold text-green-700">INFORMASI TERBARU</p>
              <h2 className="mt-2 text-3xl font-extrabold text-green-950">
                Berita Sekolah
              </h2>
            </div>
            <Link href="/berita" className="font-bold text-green-700">
              Semua Berita →
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {berita?.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                {item.gambar && (
                  <Image
                    src={item.gambar}
                    alt={item.judul}
                    width={600}
                    height={350}
                    unoptimized
                    className="h-52 w-full object-cover"
                  />
                )}
                <div className="p-6">
                  <span className="text-sm font-bold text-green-700">
                    {item.kategori}
                  </span>
                  <h3 className="mt-3 text-xl font-bold text-green-950">
                    {item.judul}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-7 text-gray-500">
                    {item.isi}
                  </p>
                </div>
              </article>
            ))}

            {(!berita || berita.length === 0) && (
              <p className="col-span-3 py-10 text-center text-gray-500">
                Belum ada berita. Silakan tambahkan melalui dashboard admin.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="bg-green-800 px-6 py-20 text-center text-white">
        <h2 className="text-3xl font-extrabold">
          Bergabunglah Bersama SMA Indonesia
        </h2>
        <p className="mt-4 text-green-100">
          Wujudkan masa depan gemilang bersama kami.
        </p>
        <Link
          href="/ppdb"
          className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-bold text-green-900"
        >
          Daftar PPDB Sekarang
        </Link>
      </section>

      <Footer />
    </>
  );
}
