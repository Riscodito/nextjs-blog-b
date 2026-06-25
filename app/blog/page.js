import { supabase } from "@/lib/supabase";
import ArticleCard from "@/components/ArticleCard";

export const revalidate = 0; // Memaksa server mengambil data paling segar tanpa cache lama

export default async function BlogListSSR() {
  // Ambil semua artikel dari database langsung di server
  const { data: articles, error } = await supabase
    .from("articles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Gagal memuat artikel dari server:", error.message);
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Semua Artikel</h1>
        <p className="text-gray-500 mt-1">
          Tersedia <span className="text-blue-600 font-bold">{articles?.length || 0}</span> artikel di database (Mode SSR)
        </p>
      </div>

      {!articles || articles.length === 0 ? (
        <div className="text-center py-12 text-gray-400">Belum ada artikel yang diterbitkan.</div>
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