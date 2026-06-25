import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "BlogResearch - Skenario B (SSR/SSG)",
  description: "Aplikasi Blog untuk Riset Performa Next.js (Server-Side)",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-gray-50 min-h-screen text-gray-900 antialiased">
        {/* HEADER / NAVBAR */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-xl font-black tracking-tight text-gray-900 group-hover:text-blue-600 transition-colors">
                BlogResearch <span className="bg-blue-600 text-white text-[10px] font-extrabold px-1.5 py-0.5 rounded ml-1 uppercase shadow-sm">SSR/SSG</span>
              </span>
            </Link>
            <nav className="flex items-center gap-6 text-sm font-semibold text-gray-600">
              <Link href="/" className="hover:text-blue-600 transition-colors">Beranda</Link>
              <Link href="/blog" className="hover:text-blue-600 transition-colors">Artikel</Link>
              <Link href="/dashboard" className="hover:text-blue-600 transition-colors bg-gray-900 text-white px-3 py-1.5 rounded-xl text-xs shadow-sm hover:bg-gray-800">Dashboard</Link>
            </nav>
          </div>
        </header>

        {/* KONTEN UTAMA */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="border-t border-gray-100 bg-white mt-20 py-6 text-center text-xs font-medium text-gray-400">
          © {new Date().getFullYear()} BlogResearch Skenario B. All rights reserved.
        </footer>
      </body>
    </html>
  );
}