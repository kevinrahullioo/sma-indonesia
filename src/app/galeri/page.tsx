import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

export default async function Galeri() {
  "use cache";
  const { data } = await supabase
    .from("galeri")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-extrabold text-green-950">
          Galeri Sekolah
        </h1>
        <p className="mt-3 text-gray-500">
          Dokumentasi kegiatan dan aktivitas siswa.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {data?.map((item) => (
            <div key={item.id} className="overflow-hidden rounded-2xl">
              <img
                src={item.gambar}
                alt={item.judul}
                className="h-64 w-full object-cover transition hover:scale-105"
              />
              <h2 className="bg-green-50 p-4 font-bold text-green-900">
                {item.judul}
              </h2>
            </div>
          ))}
        </div>

        {(!data || data.length === 0) && (
          <p className="mt-10 text-center text-gray-500">
            Galeri belum memiliki foto.
          </p>
        )}
      </main>
      <Footer />
    </>
  );
}
