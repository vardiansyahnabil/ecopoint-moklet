"use client";

import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";

const communityPosts = [
  {
    id: 1,
    name: "Rayyan",
    role: "XI RPL • Eco Warrior",
    avatar: "/images/batman.jpg",
    time: "10 menit yang lalu",
    content:
      "Baru saja menyelesaikan misi pungut 10 botol plastik di sekitar gedung sekolah SMK Telkom Malang! Lingkungan jadi bersih, dapat +50 EP pula 🌿♻️",
    image: null,
    likes: 24,
    comments: 5,
    tag: "#CleanSchool",
  },
  {
    id: 2,
    name: "Ciprut",
    role: "XI TKJ • Green Ranger",
    avatar: "/images/batman.jpg",
    time: "1 jam yang lalu",
    content:
      "Alhamdulillah selesai nanam bibit pohon mangga di belakang lab komputer. Siapa nih yang mau ikutan nyiram bareng sore nanti?",
    image: null,
    likes: 42,
    comments: 12,
    tag: "#PlantATree",
  },
  {
    id: 3,
    name: "Momon",
    role: "XI RPL • Eco Hero",
    avatar: "/images/batman.jpg",
    time: "3 jam yang lalu",
    content:
      "Kampanye bawa tumbler sendiri ke kantin hari ini sukses! Kurangi plastik sekali pakai yuk kawan-kawan Moklet!",
    image: null,
    likes: 19,
    comments: 3,
    tag: "#NoSingleUse",
  },
];

const ecoSquads = [
  {
    name: "Moklet Green Corps",
    members: 38,
    leader: "Rayyan",
    desc: "Klub resmi anak RPL & TKJ peduli lingkungan sekolah.",
  },
  {
    name: "Sawojajar Clean Action",
    members: 24,
    leader: "Ciprut",
    desc: "Aksi bersih-bersih rutin area sekitar Sawojajar.",
  },
];

export default function CommunityPage() {
  const [posts, setPosts] = useState(communityPosts);
  const [newPostText, setNewPostText] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const newPost = {
      id: posts.length + 1,
      name: "Rayyan",
      role: "XI RPL • Eco Warrior",
      avatar: "/images/batman.jpg",
      time: "Baru saja",
      content: newPostText,
      image: null,
      likes: 0,
      comments: 0,
      tag: "#EcoMoklet",
    };

    setPosts([newPost, ...posts]);
    setNewPostText("");
    showToast("✨ Postingan berhasil dibagikan ke komunitas!");
  };

  const handleLike = (id: number) => {
    setPosts(
      posts.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
    showToast("❤️ Menyukai postingan komunitas.");
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F9F1] text-[#142818] relative overflow-x-hidden">
      <div className="fixed top-[-10%] left-[-5%] w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-lime-300/20 rounded-full blur-3xl pointer-events-none" />

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#142818] text-white px-6 py-3.5 rounded-2xl shadow-2xl border border-emerald-500/40 flex items-center gap-3 animate-bounce">
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <Header onNotify={showToast} />

      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-28 relative z-10">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-emerald-800 text-xs font-bold mb-2">
            <span>🌐</span> Eco-Community Hub
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            Komunitas Pejuang Bumi
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Bagikan aksi nyatamu, beri inspirasi, dan bergabunglah dengan squad lingkungan di SMK Telkom Malang.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-emerald-100">
              <form onSubmit={handleCreatePost}>
                <div className="flex gap-4 items-start">
                  <img
                    src="/images/batman.jpg"
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-500 shrink-0"
                  />
                  <textarea
                    value={newPostText}
                    onChange={(e) => setNewPostText(e.target.value)}
                    placeholder="Ceritakan aksi hijau atau misimu hari ini di sekolah..."
                    rows={3}
                    className="w-full bg-emerald-50/40 border border-emerald-200/60 rounded-2xl p-4 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  />
                </div>
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
                  <span className="text-xs text-gray-400 font-medium">
                    📷 Foto & Lokasi otomatis terlampir
                  </span>
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-full text-xs font-bold transition cursor-pointer shadow-md"
                  >
                    Bagikan Aksi 🚀
                  </button>
                </div>
              </form>
            </div>

            <div className="space-y-4">
              {posts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-emerald-100 transition"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.avatar}
                        alt={post.name}
                        className="w-10 h-10 rounded-full object-cover ring-2 ring-emerald-200"
                      />
                      <div>
                        <h4 className="font-extrabold text-sm text-gray-900">
                          {post.name}
                        </h4>
                        <p className="text-[11px] text-gray-500">{post.role}</p>
                      </div>
                    </div>
                    <span className="text-[11px] text-gray-400 font-medium">
                      {post.time}
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 mt-4 leading-relaxed">
                    {post.content}
                  </p>

                  <div className="flex items-center gap-2 mt-3">
                    <span className="text-[10px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">
                      {post.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-6 mt-5 pt-4 border-t border-gray-100 text-xs font-bold text-gray-600">
                    <button
                      onClick={() => handleLike(post.id)}
                      className="flex items-center gap-1.5 hover:text-emerald-600 transition cursor-pointer"
                    >
                      <span>❤️</span> {post.likes} Suka
                    </button>
                    <button className="flex items-center gap-1.5 hover:text-emerald-600 transition cursor-pointer">
                      <span>💬</span> {post.comments} Komentar
                    </button>
                    <button
                      onClick={() =>
                        showToast("🔗 Tautan postingan berhasil disalin!")
                      }
                      className="ml-auto hover:text-emerald-600 transition cursor-pointer"
                    >
                      Bagikan ↗
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-emerald-100">
              <h3 className="font-extrabold text-base text-gray-900 mb-4">
                🛡️ Eco-Squad (Klub)
              </h3>
              <div className="space-y-4">
                {ecoSquads.map((squad, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100"
                  >
                    <h4 className="font-bold text-sm text-emerald-950">
                      {squad.name}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">{squad.desc}</p>
                    <div className="flex justify-between items-center mt-3 pt-2 border-t border-emerald-200/40 text-[11px] font-semibold text-emerald-800">
                      <span>👥 {squad.members} Anggota</span>
                      <button
                        onClick={() =>
                          showToast(`� Bergabung dengan ${squad.name}!`)
                        }
                        className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded-full text-[10px] cursor-pointer"
                      >
                        Gabung
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}