"use client";

import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function Home() {
  const [ep, setEp] = useState(1240);
  const [streak] = useState(7);
  const [badges] = useState(12);
  const [levelProgress, setLevelProgress] = useState(82);

  const [challengeStarted, setChallengeStarted] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [locationVerified, setLocationVerified] = useState(false);
  const [isCheckingLocation, setIsCheckingLocation] = useState(false);
  const [missionCompleted, setMissionCompleted] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [claimedRewards, setClaimedRewards] = useState<number[]>([]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPhotoPreview(imageUrl);
      showToast("📸 Foto sampah berhasil ditangkap! Lanjut verifikasi lokasi.");
    }
  };

  const handleVerifyLocation = () => {
    setIsCheckingLocation(true);
    setTimeout(() => {
      setIsCheckingLocation(false);
      setLocationVerified(true);
      showToast("📍 Lokasi terverifikasi: Area SMK Telkom Malang!");
    }, 1000);
  };

  const handleClaimMission = () => {
    if (!photoPreview || !locationVerified || missionCompleted) return;
    setEp((prev) => prev + 50);
    setLevelProgress((prev) => Math.min(prev + 10, 100));
    setMissionCompleted(true);
    showToast("🎉 Misi Selesai! Kamu mendapatkan +50 EP!");
  };

  const rewards = [
    {
      id: 1,
      title: "Voucher Kantin Moklet Rp10k",
      cost: 500,
      icon: "🍜",
      stock: "Tersisa 12",
    },
    {
      id: 2,
      title: "Tumbler Eco-Warrior",
      cost: 1200,
      icon: "🥤",
      stock: "Tersisa 5",
    },
    {
      id: 3,
      title: "Saldo GoPay / DANA Rp25k",
      cost: 2000,
      icon: "💳",
      stock: "Tersisa 8",
    },
  ];

  const handleRedeem = (reward: { id: number; title: string; cost: number }) => {
    if (ep < reward.cost) {
      showToast("⚠️ EP kamu belum cukup untuk menukar hadiah ini!");
      return;
    }
    setEp((prev) => prev - reward.cost);
    setClaimedRewards((prev) => [...prev, reward.id]);
    showToast(`🎁 Berhasil menukar ${reward.title}! Cek tiket di profil.`);
  };

  const leaderboardData = [
    { name: "Rayyan", role: "XI RPL", points: ep, isMe: true },
    { name: "Ciprut", role: "XI TKJ", points: 1180, isMe: false },
    { name: "Momon", role: "XI RPL", points: 1050, isMe: false },
  ].sort((a, b) => b.points - a.points);

  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (levelProgress / 100) * circumference;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F9F1] text-[#142818] relative overflow-x-hidden">
      <div className="fixed top-[-10%] left-[-5%] w-96 h-96 bg-emerald-300/20 rounded-full blur-3xl pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-lime-300/20 rounded-full blur-3xl pointer-events-none" />

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#142818] text-white px-6 py-3.5 rounded-2xl shadow-2xl border border-emerald-500/40 flex items-center gap-3 animate-bounce">
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      <Header onNotify={showToast} />

      <main className="flex-1 pt-28 max-w-6xl w-full mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-3 gap-6 relative z-10">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-sm border border-emerald-100/80 flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="w-full">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-emerald-800 text-xs font-bold mb-3">
                <span>🌱</span> Eco Warrior • SMK Telkom Malang
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                Good Morning, Rayyan 👋
              </h1>
              <p className="text-gray-500 mt-1 text-sm sm:text-base">
                Siap menjaga bumi hari ini? Setiap sampah yang kamu pungut bernilai poin!
              </p>

              <div className="flex flex-wrap gap-3 mt-6">
                <div className="bg-gradient-to-r from-emerald-50 to-green-100/70 border border-emerald-200 px-4 py-2.5 rounded-2xl text-sm flex items-center gap-2 shadow-2xs">
                  <span className="text-base">🪙</span>
                  <div>
                    <p className="text-[11px] text-emerald-700 font-medium leading-none">
                      Total Poin
                    </p>
                    <b className="text-emerald-950 text-base">
                      {ep.toLocaleString("id-ID")} EP
                    </b>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-orange-50 to-amber-100/60 border border-orange-200 px-4 py-2.5 rounded-2xl text-sm flex items-center gap-2 shadow-2xs">
                  <span className="text-base">🔥</span>
                  <div>
                    <p className="text-[11px] text-orange-700 font-medium leading-none">
                      Streak
                    </p>
                    <b className="text-orange-950 text-base">{streak} Hari</b>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-indigo-100/60 border border-purple-200 px-4 py-2.5 rounded-2xl text-sm flex items-center gap-2 shadow-2xs">
                  <span className="text-base">🏅</span>
                  <div>
                    <p className="text-[11px] text-purple-700 font-medium leading-none">
                      Koleksi
                    </p>
                    <b className="text-purple-950 text-base">{badges} Badge</b>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative flex flex-col items-center justify-center shrink-0">
              <svg
                className="w-32 h-32 -rotate-90 transform"
                viewBox="0 0 110 110"
              >
                <circle
                  cx="55"
                  cy="55"
                  r={radius}
                  stroke="#E2F2E6"
                  strokeWidth="10"
                  fill="transparent"
                />
                <circle
                  cx="55"
                  cy="55"
                  r={radius}
                  stroke="#10B981"
                  strokeWidth="10"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-extrabold text-2xl text-emerald-950">
                  {levelProgress}%
                </span>
                <span className="text-[10px] font-semibold text-emerald-600 uppercase tracking-wider">
                  Menuju Lv.5
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#132A18] via-[#1C3D23] to-[#0F2415] text-white rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-lg border border-emerald-800/50">
            <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 px-3 py-1 rounded-full text-xs font-semibold">
                    ⚡ Today&apos;s Daily Quest
                  </span>
                  {missionCompleted && (
                    <span className="bg-lime-400 text-emerald-950 px-3 py-1 rounded-full text-xs font-extrabold">
                      ✓ Selesai
                    </span>
                  )}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-4 tracking-tight">
                  Collect Plastic Bottles ♻️
                </h2>
                <p className="text-emerald-100/75 mt-1.5 text-sm max-w-md">
                  Kumpulkan 10 botol plastik di area <b>SMK TELKOM MALANG</b>,
                  foto buktinya, dan klaim hadiahmu!
                </p>

                <div className="flex flex-wrap gap-3 mt-6 items-center">
                  <div className="rounded-full bg-emerald-500/20 border border-emerald-400/40 px-5 py-2.5 text-lime-300 font-bold text-sm">
                    🎁 Reward: +50 EP
                  </div>
                  <button
                    onClick={() => setChallengeStarted(!challengeStarted)}
                    className={`px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 shadow-md cursor-pointer ${
                      missionCompleted
                        ? "bg-emerald-500 text-white"
                        : challengeStarted
                        ? "bg-amber-400 text-gray-900 hover:bg-amber-300"
                        : "bg-white text-emerald-950 hover:bg-lime-300 hover:scale-105"
                    }`}
                  >
                    {missionCompleted
                      ? "Misi Selesai 🎉"
                      : challengeStarted
                      ? "Tutup Panel Misi ▲"
                      : "Mulai Misi Sekarang →"}
                  </button>
                </div>
              </div>
              <div className="hidden sm:flex w-24 h-24 rounded-3xl bg-white/10 backdrop-blur-md border border-white/15 items-center justify-center text-5xl shadow-inner rotate-6">
                🌍
              </div>
            </div>
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
          </div>

          {challengeStarted && (
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-emerald-500 transition-all">
              <div className="flex justify-between items-center border-b border-gray-100 pb-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">
                    ♻️ Arena Misi: Collect Plastic
                  </h2>
                  <p className="text-gray-500 text-sm mt-0.5">
                    Lengkapi 3 langkah di bawah untuk mencairkan +50 EP
                  </p>
                </div>
                <button
                  onClick={() => setChallengeStarted(false)}
                  className="text-sm font-semibold text-gray-400 hover:text-gray-800 bg-gray-100 px-3 py-1.5 rounded-full"
                >
                  ✕ Tutup
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div
                  className={`border-2 rounded-2xl p-5 flex flex-col justify-between transition ${
                    photoPreview
                      ? "border-emerald-500 bg-emerald-50/50"
                      : "border-emerald-200 bg-emerald-50/20"
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                        Langkah 1
                      </span>
                      {photoPreview && (
                        <span className="text-emerald-600 font-bold text-sm">
                          ✅
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-gray-900">
                      Foto Bukti Sampah
                    </h4>
                    <p className="text-xs text-gray-600 mt-1">
                      Ambil foto 10 botol plastik yang sudah dikumpulkan.
                    </p>
                    {photoPreview && (
                      <img
                        src={photoPreview}
                        alt="Preview Sampah"
                        className="mt-3 w-full h-24 object-cover rounded-xl border border-emerald-300"
                      />
                    )}
                  </div>
                  <label className="mt-4 w-full bg-gray-900 hover:bg-black text-white py-2.5 rounded-full hover:scale-[1.02] transition text-xs font-bold text-center cursor-pointer block">
                    {photoPreview
                      ? "Ganti Foto 📸"
                      : "Buka Kamera / Upload 📸"}
                    <input
                      type="file"
                      accept="image/*"
                      capture="environment"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>

                <div
                  className={`border-2 rounded-2xl p-5 flex flex-col justify-between transition ${
                    locationVerified
                      ? "border-emerald-500 bg-emerald-50/50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Langkah 2
                      </span>
                      {locationVerified && (
                        <span className="text-emerald-600 font-bold text-sm">
                          ✅
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-gray-900">Verifikasi GPS</h4>
                    <p className="text-xs text-gray-600 mt-1">
                      Pastikan kamu berada di zona SMK Telkom Malang.
                    </p>
                    {locationVerified && (
                      <div className="mt-3 p-2 rounded-xl bg-emerald-100/80 text-emerald-900 text-[11px] font-semibold">
                        📍 Terdeteksi: Jl. Danau Ranau, Sawojajar (SMK Telkom)
                      </div>
                    )}
                  </div>
                  <button
                    onClick={handleVerifyLocation}
                    disabled={isCheckingLocation || locationVerified}
                    className={`mt-4 w-full py-2.5 rounded-full transition text-xs font-bold ${
                      locationVerified
                        ? "bg-emerald-100 text-emerald-800 cursor-default"
                        : "bg-gray-200 hover:bg-gray-300 text-gray-800 hover:scale-[1.02] cursor-pointer"
                    }`}
                  >
                    {isCheckingLocation
                      ? "Mendeteksi GPS..."
                      : locationVerified
                      ? "Lokasi Terverifikasi ✓"
                      : "Cek Lokasi 📍"}
                  </button>
                </div>

                <div
                  className={`border-2 rounded-2xl p-5 flex flex-col justify-between transition ${
                    missionCompleted
                      ? "border-emerald-500 bg-emerald-50"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Langkah 3
                      </span>
                      {missionCompleted && (
                        <span className="text-emerald-600 font-bold text-sm">
                          🎉
                        </span>
                      )}
                    </div>
                    <h4 className="font-bold text-gray-900">Klaim +50 EP</h4>
                    <p className="text-xs text-gray-600 mt-1">
                      Selesaikan langkah 1 & 2 untuk membuka tombol klaim.
                    </p>
                  </div>
                  <button
                    onClick={handleClaimMission}
                    disabled={!photoPreview || !locationVerified || missionCompleted}
                    className={`mt-4 w-full py-2.5 rounded-full transition text-xs font-bold ${
                      missionCompleted
                        ? "bg-emerald-700 text-white cursor-default"
                        : photoPreview && locationVerified
                        ? "bg-emerald-600 hover:bg-emerald-500 text-white shadow-md hover:scale-[1.02] cursor-pointer"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    {missionCompleted
                      ? "EP Berhasil Diklaim! ✅"
                      : "Submit & Klaim ✅"}
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-sm border border-emerald-100">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h3 className="text-lg font-extrabold text-gray-900">
                  🎁 Eco-Reward Store
                </h3>
                <p className="text-xs text-gray-500">
                  Tukarkan poin hasil pungut sampahmu dengan hadiah nyata!
                </p>
              </div>
              <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full shrink-0">
                Saldo: {ep.toLocaleString("id-ID")} EP
              </span>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              {rewards.map((item) => {
                const isClaimed = claimedRewards.includes(item.id);
                return (
                  <div
                    key={item.id}
                    className="border border-gray-100 bg-gray-50/70 hover:bg-emerald-50/40 hover:border-emerald-200 rounded-2xl p-4 flex flex-col justify-between transition"
                  >
                    <div>
                      <div className="flex justify-between items-start">
                        <span className="text-3xl">{item.icon}</span>
                        <span className="text-[10px] font-semibold bg-white px-2 py-0.5 rounded-full text-gray-500 border border-gray-100">
                          {item.stock}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-gray-900 mt-3">
                        {item.title}
                      </h4>
                      <p className="text-emerald-700 font-extrabold text-xs mt-1">
                        {item.cost.toLocaleString("id-ID")} EP
                      </p>
                    </div>
                    <button
                      onClick={() => handleRedeem(item)}
                      disabled={isClaimed}
                      className={`mt-4 w-full py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                        isClaimed
                          ? "bg-gray-200 text-gray-500 cursor-default"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white"
                      }`}
                    >
                      {isClaimed ? "Sudah Ditukar ✓" : "Tukar Hadiah"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-emerald-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-extrabold text-lg text-gray-900">
                🏆 Top Eco-Heroes
              </h3>
              <span className="text-xs text-emerald-600 font-semibold">
                Minggu Ini
              </span>
            </div>
            <div className="space-y-3">
              {leaderboardData.map((user, i) => {
                const medals = ["🥇", "🥈", "🥉"];
                return (
                  <div
                    key={user.name}
                    className={`p-3.5 rounded-2xl flex justify-between items-center transition ${
                      user.isMe
                        ? "bg-gradient-to-r from-emerald-50 to-lime-50 border-2 border-emerald-400 shadow-2xs"
                        : "bg-gray-50 border border-gray-100"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{medals[i] || `#${i + 1}`}</span>
                      <div>
                        <p className="font-bold text-sm text-gray-900">
                          {user.name}{" "}
                          {user.isMe && (
                            <span className="text-[10px] text-emerald-700">
                              (Kamu)
                            </span>
                          )}
                        </p>
                        <p className="text-[11px] text-gray-500">{user.role}</p>
                      </div>
                    </div>
                    <span className="font-extrabold text-sm text-emerald-800">
                      {user.points.toLocaleString("id-ID")} EP
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-gradient-to-b from-emerald-600 to-teal-800 text-white rounded-3xl p-6 shadow-md">
            <h3 className="font-extrabold text-base flex items-center gap-2">
              <span>🌿</span> Kontribusi Nyatamu
            </h3>
            <p className="text-emerald-100 text-xs mt-1">
              Akumulasi dampak dari sampah yang kamu kumpulkan bulan ini:
            </p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-3.5 border border-white/15">
                <p className="text-2xl font-extrabold">4.2 kg</p>
                <p className="text-[11px] text-emerald-100 mt-0.5">
                  Plastik Didaur Ulang
                </p>
              </div>
              <div className="bg-white/15 backdrop-blur-xs rounded-2xl p-3.5 border border-white/15">
                <p className="text-2xl font-extrabold">8.5 kg</p>
                <p className="text-[11px] text-emerald-100 mt-0.5">
                  Emisi CO₂ Dicegah
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}