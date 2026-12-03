"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["/", "Beranda"],
    ["/profil", "Profil"],
    ["/berita", "Berita"],
    ["/galeri", "Galeri"],
    ["/ppdb", "PPDB"],
  ];

  return (
    <header className="sticky top-0 z-50 border-b bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="rounded-xl bg-green-700 p-2 text-white">
            <GraduationCap size={28} />
          </div>
          <div>
            <h1 className="font-extrabold text-green-900">SMA INDONESIA</h1>
            <p className="text-xs text-gray-500">
              Cerdas • Berkarakter • Berprestasi
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-semibold hover:text-green-700"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/ppdb"
            className="rounded-full bg-green-700 px-5 py-3 text-sm font-bold text-white hover:bg-green-800"
          >
            Daftar Sekarang
          </Link>
        </nav>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu navigasi"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t bg-white p-6 md:hidden">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
