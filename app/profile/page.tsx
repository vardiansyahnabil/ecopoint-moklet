"use client";

import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function ProfilePage() {
  const [toast, setToast] = useState<string | null>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Rayyan",
    username: "@rayyan_moklet",
    kelas: "XI RPL • SMK Telkom Malang",
    email: "rayyan.xi@smktelkom-mlg.sch.id",
    bio: "Pelajar XI RPL yang hobi ngoding sambil menjaga kebersihan lingkungan sekolah. Satu botol plastik kecil berarti besar bagi bumi! 🌱",
  });

  const [settings, setSettings] = useState({
    dailyReminder: true,
    showOnLeaderboard: true,
    autoLocationTag: true,
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
    showToast("✅ Perubahan profil berhasil disimpan!");
  };

  const toggleSetting = (key: keyof typeof settings, label: string) => {
    setSettings((prev) => {
      const nextVal = !prev[key];
      showToast(
        `${nextVal ? "🔔" : "🔕"} ${label} ${
          nextVal ? "diaktifkan" : "dinonaktifkan"
        }.`
      );
      return { ...prev, [key]: nextVal };
    });
  };

  const badges = [
    {
      id: 1,
      icon: "🧴",
      name: "Plastic Hunter",
      desc: "Kumpulkan 50+ botol plastik",
      unlocked: true,
    },
    {
      id: 2,
      icon: "🔥",
      name: "7 Days Streak",
      desc: "Aktif misi 7 hari berturut-turut",
      unlocked: true,
    },
    {
      id: 3,
      icon: "🏫",
      name: "Moklet Hero",
      desc: "Selesaikan 10 misi di area sekolah",
      unlocked: true,
    },
    {
      id: 4,
      icon: "🌳",
      name: "Tree Planter",
      desc: "Tanam 5 bibit pohon baru",
      unlocked: true,
    },
    {
      id: 5,
      icon: "⚡",
      name: "E-Waste Saver",
      desc: "Daur ulang 3 perangkat elektronik",
      unlocked: false,
    },
    {
      id: 6,
      icon: "👑",
      name: "Eco Legend",
      desc: "Capai 5,000 total EcoPoints",
      unlocked: false,
    },
  ];

  const activityHistory = [
    {
      id: 101,
      title: "Collect Plastic (10 Botol)",
      location: "SMK Telkom Malang • Sawojajar",
      date: "Hari ini, 09:45 WIB",
      ep: "+50 EP",
      status: "Terverifikasi",
    },
    {
      id: 102,
      title: "No Single-Use Plastic",
      location: "Kantin Sekolah",
      date: "Kemarin, 13:20 WIB",
      ep: "+40 EP",
      status: "Terverifikasi",
    },
    {
      id: 103,
      title: "Plant a Tree",
      location: "Taman Belakang Lab RPL",
      date: "24 Nov 2026",
      ep: "+100 EP",
      status: "Terverifikasi",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F9F1] text-[#142818] relative overflow-x-hidden">
      <div className="fixed top-[-10%] left-[-5%] w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-lime-300/20 rounded-full blur-3xl pointer-events-none" />

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#142818] text-white px-6 py-3.5 rounded-2xl shadow-2xl border border-emerald-500/40 flex items-center gap-3 animate-bounce">
          <span className="text-sm font-medium">{toast}</span>
        </div>
      )}

      <Header ep={1240} onNotify={showToast} />

      <main className="flex-1 pt-28 max-w-6xl w-full mx-auto px-4 sm:px-6 pb-8 relative z-10 space-y-6">
        <section className="bg-white/90 backdrop-blur-sm rounded-3xl border border-emerald-100 shadow-sm overflow-hidden">
          <div className="h-32 sm:h-40 bg-gradient-to-r from-[#132A18] via-emerald-800 to-teal-700 relative">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
            <span className="absolute top-4 right-4 bg-white/15 backdrop-blur-md text-white text-xs font-bold px-3.5 py-1.5 rounded-full border border-white/20">
              🏆 Peringkat #1 Sekolah
            </span>
          </div>

          <div className="px-6 sm:px-8 pb-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between -mt-12 sm:-mt-14 gap-4">
              <div className="flex flex-col sm:flex-row sm:items-end gap-4">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden ring-4 ring-white shadow-lg bg-emerald-100 shrink-0">
                  <img
                    src="/images/batman.jpg"
                    alt={profile.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                      {profile.name}
                    </h1>
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3 py-1 rounded-full">
                      Lv. 4 Eco Warrior
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-emerald-700 mt-0.5">
                    {profile.username} • {profile.kelas}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsEditing(!isEditing)}
                className="self-start sm:self-auto px-5 py-2.5 rounded-full text-xs font-bold border border-emerald-200 bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-900 transition cursor-pointer shadow-2xs"
              >
                {isEditing ? "Batal Edit ✕" : "Edit Profil ✏️"}
              </button>
            </div>

            {isEditing ? (
              <form
                onSubmit={handleSaveProfile}
                className="mt-6 p-5 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Nama Tampilan
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                      }
                      className="w-full bg-white border border-emerald-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Kelas & Sekolah
                    </label>
                    <input
                      type="text"
                      value={profile.kelas}
                      onChange={(e) =>
                        setProfile({ ...profile, kelas: e.target.value })
                      }
                      className="w-full bg-white border border-emerald-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Bio Eco-Hero
                  </label>
                  <textarea
                    rows={2}
                    value={profile.bio}
                    onChange={(e) =>
                      setProfile({ ...profile, bio: e.target.value })
                    }
                    className="w-full bg-white border border-emerald-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2 rounded-full text-xs font-bold cursor-pointer shadow-sm"
                  >
                    Simpan Perubahan 💾
                  </button>
                </div>
              </form>
            ) : (
              <p className="mt-4 text-sm text-gray-600 max-w-2xl leading-relaxed">
                {profile.bio}
              </p>
            )}

            <div className="mt-6 pt-5 border-t border-gray-100">
              <div className="flex justify-between text-xs font-bold mb-1.5">
                <span className="text-gray-700">
                  Progress Level 4 → Level 5 (Eco Guardian)
                </span>
                <span className="text-emerald-700">1.240 / 1.500 EP (82%)</span>
              </div>
              <div className="w-full h-2.5 bg-emerald-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-lime-500 rounded-full"
                  style={{ width: "82%" }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-5 border border-emerald-100 shadow-sm">
            <span className="text-2xl">🪙</span>
            <p className="text-2xl font-extrabold text-gray-900 mt-2">
              {(1240).toLocaleString("id-ID")} EP
            </p>
            <p className="text-xs text-gray-500 font-medium">Total EcoPoints</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-5 border border-emerald-100 shadow-sm">
            <span className="text-2xl">♻️</span>
            <p className="text-2xl font-extrabold text-gray-900 mt-2">68 Botol</p>
            <p className="text-xs text-gray-500 font-medium">Sampah Dipungut</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-5 border border-emerald-100 shadow-sm">
            <span className="text-2xl">🔥</span>
            <p className="text-2xl font-extrabold text-gray-900 mt-2">7 Hari</p>
            <p className="text-xs text-gray-500 font-medium">Streak Terpanjang</p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-5 border border-emerald-100 shadow-sm">
            <span className="text-2xl">🎁</span>
            <p className="text-2xl font-extrabold text-gray-900 mt-2">3 Hadiah</p>
            <p className="text-xs text-gray-500 font-medium">Voucher Ditukar</p>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-sm">
              <div className="flex justify-between items-center mb-5">
                <div>
                  <h2 className="text-lg font-extrabold text-gray-900">
                    🏅 Koleksi Lencana (Badges)
                  </h2>
                  <p className="text-xs text-gray-500">
                    Klik lencana untuk melihat detail pencapaianmu.
                  </p>
                </div>
                <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
                  4 / 6 Terbuka
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {badges.map((badge) => (
                  <button
                    key={badge.id}
                    type="button"
                    onClick={() =>
                      showToast(
                        badge.unlocked
                          ? `🏅 Lencana "${badge.name}": ${badge.desc}`
                          : `🔒 Terkunci — Syarat: ${badge.desc}`
                      )
                    }
                    className={`p-4 rounded-2xl border text-left transition cursor-pointer ${
                      badge.unlocked
                        ? "bg-gradient-to-br from-emerald-50 to-lime-50/60 border-emerald-200 hover:shadow-sm"
                        : "bg-gray-50 border-gray-200 opacity-55 grayscale"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-3xl">{badge.icon}</span>
                      <span className="text-xs">{badge.unlocked ? "✅" : "🔒"}</span>
                    </div>
                    <h4 className="font-bold text-sm text-gray-900 mt-2.5">
                      {badge.name}
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-2">
                      {badge.desc}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 border border-emerald-100 shadow-sm">
              <h2 className="text-lg font-extrabold text-gray-900 mb-1">
                📜 Riwayat Misi & Verifikasi
              </h2>
              <p className="text-xs text-gray-500 mb-5">
                Catatan bukti foto sampah yang telah diverifikasi sistem.
              </p>

              <div className="space-y-3">
                {activityHistory.map((act) => (
                  <div
                    key={act.id}
                    className="p-4 rounded-2xl bg-gray-50/80 border border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <h4 className="font-bold text-sm text-gray-900">
                        {act.title}
                      </h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        📍 {act.location} • {act.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5 self-start sm:self-center">
                      <span className="text-[11px] font-bold bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">
                        ✓ {act.status}
                      </span>
                      <span className="text-sm font-extrabold text-emerald-700">
                        {act.ep}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-emerald-100 shadow-sm">
              <h3 className="font-extrabold text-base text-gray-900 mb-4">
                📋 Informasi Akun
              </h3>
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-gray-50">
                  <p className="text-gray-400 font-semibold">Email Sekolah</p>
                  <p className="font-bold text-gray-800 mt-0.5">
                    {profile.email}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-gray-50">
                  <p className="text-gray-400 font-semibold">Zona Misi Utama</p>
                  <p className="font-bold text-gray-800 mt-0.5">
                    SMK Telkom Malang (Sawojajar)
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-gray-50">
                  <p className="text-gray-400 font-semibold">Bergabung Sejak</p>
                  <p className="font-bold text-gray-800 mt-0.5">Oktober 2026</p>
                </div>
              </div>
            </div>

            <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 border border-emerald-100 shadow-sm">
              <h3 className="font-extrabold text-base text-gray-900 mb-4">
                ⚙️ Preferensi EcoPoint
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      Pengingat Misi Harian
                    </p>
                    <p className="text-[11px] text-gray-500">
                      Notifikasi saat misi baru tersedia
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      toggleSetting("dailyReminder", "Pengingat Misi Harian")
                    }
                    className={`w-11 h-6 rounded-full transition p-0.5 cursor-pointer ${
                      settings.dailyReminder ? "bg-emerald-600" : "bg-gray-300"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        settings.dailyReminder ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      Tampil di Leaderboard
                    </p>
                    <p className="text-[11px] text-gray-500">
                      Izinkan siswa lain melihat peringkatmu
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      toggleSetting("showOnLeaderboard", "Tampil di Leaderboard")
                    }
                    className={`w-11 h-6 rounded-full transition p-0.5 cursor-pointer ${
                      settings.showOnLeaderboard
                        ? "bg-emerald-600"
                        : "bg-gray-300"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        settings.showOnLeaderboard
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-gray-800">
                      Tag Lokasi Otomatis
                    </p>
                    <p className="text-[11px] text-gray-500">
                      Sertakan lokasi saat upload bukti sampah
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      toggleSetting("autoLocationTag", "Tag Lokasi Otomatis")
                    }
                    className={`w-11 h-6 rounded-full transition p-0.5 cursor-pointer ${
                      settings.autoLocationTag ? "bg-emerald-600" : "bg-gray-300"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white transition-transform ${
                        settings.autoLocationTag
                          ? "translate-x-5"
                          : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}