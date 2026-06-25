import { supabase } from "@/lib/supabase";
import ArticleCard from "@/components/ArticleCard";
import Link from "next/link";

// Memaksa Next.js versi terbaru untuk selalu mengambil data paling segar dari server (Dynamic SSR)
export const revalidate = 0;

export default async function HomeSSR() {
  // Ambil data langsung dari Supabase di sisi server
  const { data: articles, error } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false })
    .range(0, 5); // Mengambil index 0 sampai 5 (Total: 6 artikel terbaru sesuai PRD)

  if (error) {
    console.error("Gagal mengambil data dari server:", error.message);
  }

  return (
    <div className="space-y-12 py-4">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-900 to-indigo-950 rounded-3xl p-8 md:p-12 text-white shadow-xl space-y-4 relative overflow-hidden">
        <span className="bg-blue-500/30 text-blue-300 text-xs font-bold px-3 py-1 rounded-full border border-blue-400/20 uppercase tracking-wider">
          Eksperimen Skenario B (SSR)
        </span>
        <h1 className="text-4xl md:text-5xl font-black tracking-tight max-w-2xl leading-tight">
          Analisis Kecepatan Website Menggunakan Server Component Murni.
        </h1>
        <p className="text-blue-100 text-sm md:text-base max-w-xl leading-relaxed">
          Seluruh elemen halaman ini dirakit langsung di server, memangkas proses pemuatan data di sisi klien (no useEffect) untuk menghasilkan metrik FCP yang optimal.
        </p>
      </div>

      {/* Grid Artikel */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight">Artikel Terbaru</h2>
          <Link href="/blog" className="text-sm font-bold text-blue-600 hover:underline">
            Lihat Semua Blog →
          </Link>
        </div>

        {!articles || articles.length === 0 ? (
          <div className="text-center py-12 text-gray-400">Tidak ada artikel terbaru ditemukan.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((item) => (
              <ArticleCard key={item.id} article={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}