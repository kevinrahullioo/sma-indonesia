import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-green-950 px-6 py-12 text-white">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <h2 className="text-2xl font-bold">SMA INDONESIA</h2>
          <p className="mt-4 text-sm leading-7 text-green-100">
            Membentuk generasi unggul, cerdas, berkarakter, dan siap menghadapi
            masa depan.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Menu</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-green-100">
            <Link href="/profil">Profil Sekolah</Link>
            <Link href="/berita">Berita</Link>
            <Link href="/galeri">Galeri</Link>
            <Link href="/ppdb">PPDB Online</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Kontak Sekolah</h3>
          <p className="mt-4 text-sm leading-7 text-green-100">
            Jl. Pendidikan No. 1, Indonesia
            <br />
            Email: info@smaindonesia.sch.id
            <br />
            Telepon: (0354) 123456
          </p>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-green-800 pt-6 text-center text-sm text-green-200">
        © 2026 SMA Indonesia. Hak Cipta Dilindungi.
      </div>
    </footer>
  );
}
