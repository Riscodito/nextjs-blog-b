import Link from "next/link";

export default function ArticleCard({ article }) {
  const formatTanggal = (dateString) => {
    return new Date(dateString).toLocaleDateString("id-ID", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full group">
      {/* Area Gambar Cover dari Supabase Storage */}
      <div className="relative aspect-video w-full bg-gray-50 border-b border-gray-50 overflow-hidden">
        <img
          src={article.cover_image}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Badge Kategori dengan sifat tautan/Link */}
        <Link 
          href={`/kategori/${article.category.toLowerCase()}`}
          className="absolute top-3 left-3 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-md uppercase tracking-wider transition-colors z-10"
        >
          {article.category}
        </Link>
      </div>

      {/* Area Teks Konten */}
      <div className="p-5 flex flex-col flex-grow space-y-3">
        <time className="text-xs font-medium text-gray-400">
          {formatTanggal(article.created_at)}
        </time>
        <h3 className="text-lg font-bold text-gray-900 leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-gray-500 text-sm line-clamp-2 leading-relaxed flex-grow">
          {article.excerpt}
        </p>
        <div className="pt-2">
          <Link
            href={`/blog/${article.slug}`}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors inline-flex items-center gap-1"
          >
            Baca Selengkapnya <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}