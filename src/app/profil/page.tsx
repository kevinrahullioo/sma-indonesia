import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Profil() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-20">
        <p className="font-bold text-green-700">TENTANG KAMI</p>
        <h1 className="mt-3 text-4xl font-extrabold text-green-950">
          Profil SMA Indonesia
        </h1>
        <p className="mt-6 max-w-3xl leading-8 text-gray-600">
          SMA Indonesia merupakan lembaga pendidikan menengah atas yang
          berkomitmen memberikan pendidikan berkualitas. Kami mengembangkan
          kemampuan akademik, keterampilan, kreativitas, dan karakter peserta
          didik.
        </p>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl bg-green-50 p-8">
            <h2 className="text-2xl font-bold text-green-900">Visi</h2>
            <p className="mt-4 leading-8 text-gray-600">
              Menjadi sekolah unggulan yang menghasilkan generasi beriman,
              berprestasi, mandiri, berkarakter, dan berwawasan global.
            </p>
          </div>

          <div className="rounded-2xl bg-green-50 p-8">
            <h2 className="text-2xl font-bold text-green-900">Misi</h2>
            <ul className="mt-4 list-inside list-disc space-y-3 leading-7 text-gray-600">
              <li>Meningkatkan mutu pembelajaran.</li>
              <li>Mengembangkan bakat dan minat siswa.</li>
              <li>Membentuk karakter disiplin dan bertanggung jawab.</li>
              <li>Meningkatkan prestasi akademik dan nonakademik.</li>
              <li>Mengembangkan budaya literasi dan teknologi.</li>
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
