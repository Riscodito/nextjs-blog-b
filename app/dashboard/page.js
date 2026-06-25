"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

export default function DashboardWrite() {
  const [loading, setLoading] = useState(false);
  const [articles, setArticles] = useState([]);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "Teknologi",
    cover_image: "https://zdozqfqrdbfiynyqmwnx.supabase.co/storage/v1/object/public/blog-assets/computer-illustration.jpg"
  });

  // 1. Ambil daftar artikel untuk kebutuhan manajemen hapus data
  const fetchArticles = async () => {
    const { data } = await supabase
      .from("articles")
      .select("id, title, category")
      .order("created_at", { ascending: false });
    if (data) setArticles(data);
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const handleTitleChange = (e) => {
    const titleVal = e.target.value;
    const slugVal = titleVal
      .toLowerCase()
      .replace(/[^a-zA-Z0-9\s]/g, "")
      .replace(/\s+/g, "-");
    setForm({ ...form, title: titleVal, slug: slugVal });
  };

  // 2. Fungsi Tambah Artikel
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from("articles").insert([form]);

    setLoading(false);
    if (error) {
      alert("Gagal menambah artikel: " + error.message);
    } else {
      alert("Artikel Berhasil Ditambahkan!");
      setForm({
        title: "",
        slug: "",
        excerpt: "",
        content: "",
        category: "Teknologi",
        cover_image: "https://zdozqfqrdbfiynyqmwnx.supabase.co/storage/v1/object/public/blog-assets/computer-illustration.jpg"
      });
      fetchArticles(); // Refresh list setelah nambah
    }
  };

  // 3. Fungsi Hapus Artikel
  const handleDrop = async (id) => {
    if (confirm("Apakah Anda yakin ingin menghapus artikel ini dari database Supabase?")) {
      const { error } = await supabase.from("articles").delete().eq("id", id);
      if (error) {
        alert("Gagal menghapus: " + error.message);
      } else {
        alert("Artikel berhasil dihapus!");
        fetchArticles(); // Refresh list setelah hapus
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* KIRI: FORM INPUT */}
      <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-6">
        <div>
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Tambah Artikel Riset Baru</h1>
          <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider mt-1">Skenario B (SSR Panel)</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-bold text-gray-700">Judul Artikel</label>
              <input
                type="text"
                required
                placeholder="Contoh: Optimasi LCP di Next.js"
                value={form.title}
                onChange={handleTitleChange}
                className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-gray-700">Custom Slug (Otomatis)</label>
              <input
                type="text"
                required
                readOnly
                placeholder="optimasi-lcp-di-nextjs"
                value={form.slug}
                className="w-full px-4 py-2 border border-gray-100 bg-gray-50 text-gray-400 rounded-xl cursor-not-allowed outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-gray-700">Kategori Artikel</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl bg-white"
            >
              <option value="Teknologi">Teknologi</option>
              <option value="Programming">Programming</option>
              <option value="Tutorial">Tutorial</option>
              <option value="Pengalaman">Pengalaman</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="font-bold text-gray-700">Ringkasan Pendek (Excerpt)</label>
            <input
              type="text"
              required
              placeholder="Tulis ringkasan..."
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl"
            />
          </div>

          <div className="space-y-1">
            <label className="font-bold text-gray-700">Isi Konten Lengkap</label>
            <textarea
              required
              rows="5"
              placeholder="Tulis materi riset di sini..."
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              className="w-full px-4 py-2 border border-gray-200 rounded-xl"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors disabled:bg-blue-400"
          >
            {loading ? "Menyimpan ke Cloud..." : "Terbitkan Artikel Riset"}
          </button>
        </form>
      </div>

      {/* KANAN: MANAJEMEN DATA (HAPUS) */}
      <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-4 h-fit">
        <h2 className="text-lg font-bold text-gray-900 tracking-tight">Daftar Manajemen Data</h2>
        <div className="divide-y divide-gray-100 max-h-[450px] overflow-y-auto pr-1">
          {articles.map((art) => (
            <div key={art.id} className="py-3 flex items-center justify-between gap-4 text-xs">
              <div className="space-y-0.5 truncate">
                <p className="font-bold text-gray-800 truncate">{art.title}</p>
                <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded font-medium uppercase">{art.category}</span>
              </div>
              <button
                onClick={() => handleDrop(art.id)}
                className="text-red-600 hover:text-white hover:bg-red-600 p-1.5 rounded-lg border border-red-100 hover:border-red-600 transition-all font-medium shrink-0"
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}