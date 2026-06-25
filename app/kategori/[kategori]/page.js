import { supabase } from "@/lib/supabase";
import ArticleCard from "@/components/ArticleCard";

// TUNTUTAN PRD: generateStaticParams untuk prapembuatan halaman statis (SSG)
export async function generateStaticParams() {
  const daftarKategori = ["teknologi", "programming", "tutorial", "pengalaman"];
  
  return daftarKategori.map((kat) => ({
    kategori: kat,
  }));
}

// Tambahkan async di depan fungsi komponen jika belum ada
export default async function CategoryPageSSG({ params }) {
  // 1. SOLUSI FIX NEXT.JS TERBARU: Lakukan await pada params terlebih dahulu
  const resolvedParams = await params;
  const kategori = resolvedParams.kategori;

  // 2. Filter data artikel berdasarkan kategori dari sisi server
  const { data: articles, error } = await supabase
    .from("articles")
    .select("*")
    .eq("category", kategori.toLowerCase())
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Gagal memuat kategori dari server:", error.message);
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight capitalize">
          Kategori: {kategori}
        </h1>
        <p className="text-gray-500 mt-1">
          Menampilkan <span className="text-blue-600 font-bold">{articles?.length || 0}</span> artikel (Mode SSG)
        </p>
      </div>

      {!articles || articles.length === 0 ? (
        <div className="text-center py-12 text-gray-400">Tidak ada artikel di kategori ini.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((item) => (
            <ArticleCard key={item.id} article={item} />
          ))}
        </div>
      )}
    </div>
  );
}