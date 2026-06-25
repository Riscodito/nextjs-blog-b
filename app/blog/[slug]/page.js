import { supabase } from "@/lib/supabase";
import Link from "next/link";

// 1. TUNTUTAN PRD: generateStaticParams untuk prapembuatan halaman detail secara statis (SSG)
export async function generateStaticParams() {
  // Ambil semua slug yang ada di database untuk didaftarkan sebagai halaman statis
  const { data: articles } = await supabase.from("articles").select("slug");

  if (!articles) return [];

  return articles.map((art) => ({
    slug: art.slug,
  }));
}

// Kita hapus "revalidate = 0" agar halaman ini murni memanfaatkan siklus SSG Next.js
export default async function ArticleDetailSSG({ params }) {
  // Await params untuk keselarasan Next.js versi terbaru
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  // Mengambil data artikel spesifik berdasarkan slug
  const { data: article, error } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error || !article) {
    return (
      <div className="text-center py-20 space-y-4">
        <h1 className="text-2xl font-bold text-gray-800">Artikel Tidak Ditemukan</h1>
        <Link href="/blog" className="text-blue-600 hover:underline text-sm">← Kembali ke Blog</Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto space-y-6 py-4">
      <Link href="/blog" className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors inline-flex items-center gap-1">
        ← Kembali ke Semua Artikel
      </Link>

      <div className="space-y-3">
        <Link 
          href={`/kategori/${article.category.toLowerCase()}`}
          className="inline-block bg-blue-100 hover:bg-blue-200 text-blue-800 text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider transition-colors"
        >
          {article.category}
        </Link>
        
        <h1 className="text-3xl md:text-4xl font-black text-gray-900 leading-tight">
          {article.title}
        </h1>
        <time className="block text-xs font-medium text-gray-400">
          {new Date(article.created_at).toLocaleDateString("id-ID", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      </div>

      <div className="aspect-video w-full rounded-2xl overflow-hidden border border-gray-100 bg-gray-50">
        <img
          src={article.cover_image}
          alt={article.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="prose prose-blue max-w-none text-gray-700 leading-relaxed space-y-4 pt-4 text-base">
        <p className="font-medium text-gray-900 text-lg border-l-4 border-blue-600 pl-4 py-1 bg-blue-50/50 rounded-r-xl">
          {article.excerpt}
        </p>
        <div className="whitespace-pre-line text-justify">
          {article.content}
        </div>
      </div>
    </article>
  );
}