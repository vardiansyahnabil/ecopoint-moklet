"use client";

import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";

const challenges = [
  {
    id: 1,
    icon: "🧴",
    cat: "Plastic",
    title: "Collect Plastic",
    desc: "Kumpulkan 10 botol plastik di Taman Kota / SMK Telkom Malang",
    ep: 50,
    coin: 20,
    time: "12h left",
    diff: "Easy",
    progress: 0,
    featured: true,
  },
  {
    id: 2,
    icon: "🌳",
    cat: "Organic",
    title: "Plant a Tree",
    desc: "Tanam 1 bibit pohon di area sekolah atau rumah",
    ep: 100,
    coin: 40,
    time: "2d left",
    diff: "Medium",
    progress: 30,
  },
  {
    id: 3,
    icon: "🥤",
    cat: "Plastic",
    title: "Bottle Hunt",
    desc: "Kumpulkan 10 botol bekas minuman ringan",
    ep: 80,
    coin: 30,
    time: "1d left",
    diff: "Medium",
    progress: 0,
  },
  {
    id: 4,
    icon: "🏖️",
    cat: "Plastic",
    title: "Clean Beach / Area",
    desc: "Bersihkan 5 kg sampah anorganik di lingkungan sekitar",
    ep: 150,
    coin: 60,
    time: "3d left",
    diff: "Hard",
    progress: 60,
  },
  {
    id: 5,
    icon: "🍂",
    cat: "Organic",
    title: "Compost Day",
    desc: "Buat kompos dari sisa sampah dapur organik",
    ep: 60,
    coin: 25,
    time: "8h left",
    diff: "Easy",
    progress: 0,
  },
  {
    id: 6,
    icon: "💧",
    cat: "Plastic",
    title: "No Single-Use",
    desc: "Hindari penggunaan plastik sekali pakai seharian penuh",
    ep: 40,
    coin: 15,
    time: "5h left",
    diff: "Easy",
    progress: 100,
  },
];

const categories = ["All", "Plastic", "Organic", "E-Waste"] as const;
type Category = (typeof categories)[number];

export default function ChallengesSection() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [started, setStarted] = useState<number[]>([6]);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const filteredChallenges = challenges
    .filter((challenge) => !challenge.featured)
    .filter(
      (challenge) =>
        selectedCategory === "All" || challenge.cat === selectedCategory
    );

  function toggleChallenge(id: number, title: string) {
    setStarted((previous) => {
      const isAlreadyStarted = previous.includes(id);
      if (isAlreadyStarted) {
        showToast(`⚠️ Misi "${title}" ditunda/dibatalkan.`);
        return previous.filter((item) => item !== id);
      } else {
        showToast(`🚀 Berhasil mengambil misi "${title}"! Ayo selesaikan.`);
        return [...previous, id];
      }
    });
  }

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
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-emerald-800 text-xs font-bold mb-2">
              <span>🎯</span> Eco-Quests & Missions
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
              Explore Challenges
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Pilih misi lingkungan, kumpulkan bukti, dan raih reward EP-mu!
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer shadow-2xs ${
                    active
                      ? "bg-emerald-700 text-white shadow-md scale-105"
                      : "bg-white text-gray-600 border border-emerald-100 hover:bg-emerald-50 hover:text-emerald-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        {selectedCategory === "All" && (
          <section className="bg-gradient-to-br from-[#132A18] via-[#1C3D23] to-[#0F2415] text-white rounded-3xl p-6 sm:p-8 mb-8 relative overflow-hidden shadow-lg border border-emerald-800/50">
            <div className="relative z-10 flex flex-col sm:flex-row justify-between sm:items-center gap-6">
              <div>
                <span className="inline-flex items-center gap-1.5 bg-amber-400 text-gray-950 text-xs px-3 py-1 rounded-full font-extrabold shadow-sm">
                  🔥 2X BONUS TODAY
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-3 tracking-tight">
                  Collect Plastic 🧴
                </h2>
                <p className="text-emerald-100/80 mt-1.5 text-sm max-w-lg">
                  Kumpulkan 10 botol plastik di area sekitar sekolah. Sudah{" "}
                  <b>247 Eco-Heroes</b> bergabung hari ini!
                </p>
                <div className="flex flex-wrap gap-3 mt-4">
                  <span className="bg-emerald-500/20 border border-emerald-400/30 text-lime-300 px-3 py-1.5 rounded-full text-xs font-bold">
                    +50 EP
                  </span>
                  <span className="bg-amber-500/20 border border-amber-400/30 text-amber-300 px-3 py-1.5 rounded-full text-xs font-bold">
                    +20 Coins
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleChallenge(1, "Collect Plastic")}
                className={`relative z-10 shrink-0 px-8 py-3 rounded-full font-bold text-sm transition-all shadow-md cursor-pointer ${
                  started.includes(1)
                    ? "bg-emerald-500 text-white"
                    : "bg-white text-emerald-950 hover:bg-lime-300 hover:scale-105"
                }`}
              >
                {started.includes(1)
                  ? "In Progress ✓"
                  : "Start Challenge →"}
              </button>
            </div>
            <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-emerald-400/20 blur-3xl pointer-events-none" />
          </section>
        )}

        {filteredChallenges.length > 0 ? (
          <section
            aria-label="Challenge list"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredChallenges.map((challenge) => {
              const isCompleted = challenge.progress === 100;
              const isStarted = started.includes(challenge.id);

              return (
                <article
                  key={challenge.id}
                  className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-emerald-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-3xl p-2.5 bg-emerald-50 rounded-2xl border border-emerald-100">
                        {challenge.icon}
                      </span>
                      <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-100/70 px-3 py-1 rounded-full uppercase tracking-wider">
                        {challenge.diff}
                      </span>
                    </div>

                    <p className="text-[11px] font-extrabold tracking-widest text-emerald-600 uppercase">
                      {challenge.cat}
                    </p>
                    <h3 className="text-lg font-extrabold text-gray-900 mt-1">
                      {challenge.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-gray-500 mt-2 min-h-[36px]">
                      {challenge.desc}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 mt-4 text-xs font-bold">
                      <span className="bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg border border-emerald-200/60">
                        +{challenge.ep} EP
                      </span>
                      <span className="bg-amber-50 text-amber-800 px-2.5 py-1 rounded-lg border border-amber-200/60">
                        +{challenge.coin} Coins
                      </span>
                      <span className="text-gray-400 text-[11px] ml-auto font-medium">
                        ⏱ {challenge.time}
                      </span>
                    </div>

                    <div className="mt-5">
                      <div className="flex justify-between text-[11px] font-semibold text-gray-500 mb-1.5">
                        <span>Progress Misi</span>
                        <span>{challenge.progress}%</span>
                      </div>
                      <div
                        className="w-full h-2 bg-gray-100 rounded-full overflow-hidden"
                        role="progressbar"
                        aria-valuenow={challenge.progress}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isCompleted ? "bg-emerald-600" : "bg-emerald-500"
                          }`}
                          style={{ width: `${challenge.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center gap-3">
                    <span
                      className={`text-xs font-bold ${
                        isCompleted
                          ? "text-emerald-700"
                          : isStarted
                          ? "text-amber-700"
                          : "text-gray-400"
                      }`}
                    >
                      {isCompleted
                        ? "Selesai ✓"
                        : isStarted
                        ? "Sedang Berjalan..."
                        : "Belum Dimulai"}
                    </span>
                    <button
                      type="button"
                      disabled={isCompleted}
                      onClick={() => toggleChallenge(challenge.id, challenge.title)}
                      className={`text-xs px-4 py-2 rounded-full font-bold transition-all cursor-pointer ${
                        isCompleted
                          ? "bg-emerald-100 text-emerald-800 cursor-not-allowed"
                          : isStarted
                          ? "bg-amber-100 text-amber-900 hover:bg-amber-200"
                          : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
                      }`}
                    >
                      {isCompleted ? "Done" : isStarted ? "Lanjut" : "Mulai Misi"}
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        ) : (
          <div className="bg-white/90 backdrop-blur-sm border border-emerald-100 rounded-3xl p-10 text-center shadow-sm">
            <p className="text-lg font-extrabold text-gray-900">
              Tidak ada tantangan dalam kategori ini
            </p>
            <p className="text-gray-500 text-sm mt-1">
              Coba pilih kategori filter yang lain atau reset pilihanmu.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="mt-5 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full font-bold text-xs transition cursor-pointer shadow-md"
            >
              Tampilkan Semua Tantangan
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}