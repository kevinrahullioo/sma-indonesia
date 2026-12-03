import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

export default async function Berita() {
  "use cache";
  const { data } = await supabase
    .from("berita")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen max-w-7xl px-6 py-20">
        <h1 className="text-4xl font-extrabold text-green-950">
          Berita dan Pengumuman
        </h1>
        <p className="mt-3 text-gray-500">
          Informasi terbaru seputar kegiatan SMA Indonesia.
        </p>

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {data?.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border"
            >
              {item.gambar && (
                <img
                  src={item.gambar}
                  alt={item.judul}
                  className="h-52 w-full object-cover"
                />
              )}
              <div className="p-6">
                <span className="text-sm font-bold text-green-700">
                  {item.kategori}
                </span>
                <h2 className="mt-3 text-xl font-bold text-green-950">
                  {item.judul}
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.isi}
                </p>
                <p className="mt-4 text-xs text-gray-400">
                  {new Date(item.created_at).toLocaleDateString("id-ID")}
                </p>
              </div>
            </article>
          ))}
        </div>

        {(!data || data.length === 0) && (
          <p className="mt-10 text-center text-gray-500">Belum ada berita.</p>
        )}
      </main>
      <Footer />
    </>
  );
}
