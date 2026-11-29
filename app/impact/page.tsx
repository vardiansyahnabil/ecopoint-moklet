"use client";

import { useState } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function ImpactPage() {
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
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
            <span>📈</span> Real-Time Environmental Impact
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            Dampak Kolektif EcoPoint
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Seberapa besar perubahan yang kita buat bersama di SMK Telkom Malang dan sekitarnya?
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-emerald-100">
            <span className="text-3xl">🧴</span>
            <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">
              {(1450).toLocaleString("id-ID")}+
            </p>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              Botol Plastik Dikumpulkan
            </p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-emerald-100">
            <span className="text-3xl">🌳</span>
            <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">
              85 Batang
            </p>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              Pohon Berhasil Ditanam
            </p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-emerald-100">
            <span className="text-3xl">💨</span>
            <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">
              320 kg
            </p>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              Emisi CO₂ Dicegah
            </p>
          </div>
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-emerald-100">
            <span className="text-3xl">👥</span>
            <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">
              512 Siswa
            </p>
            <p className="text-xs text-gray-500 mt-1 font-medium">
              Eco-Heroes Aktif
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white/90 backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-sm border border-emerald-100">
            <h3 className="font-extrabold text-lg text-gray-900 mb-2">
              📊 Kontribusi per Jurusan (SMK Telkom Malang)
            </h3>
            <p className="text-xs text-gray-500 mb-6">
              Perbandingan poin keaktifan tiap jurusan dalam menjaga lingkungan.
            </p>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
                  <span>RPL (Rekayasa Perangkat Lunak)</span>
                  <span>45% (Unggul)</span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-600 rounded-full"
                    style={{ width: "45%" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
                  <span>TKJ (Teknik Komputer & Jaringan)</span>
                  <span>35%</span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-teal-500 rounded-full"
                    style={{ width: "35%" }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
                  <span>Jurusan Lainnya</span>
                  <span>20%</span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-lime-500 rounded-full"
                    style={{ width: "20%" }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#132A18] via-[#1C3D23] to-[#0F2415] text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between">
            <div>
              <span className="bg-emerald-500/20 text-lime-300 text-xs px-3 py-1 rounded-full font-bold border border-emerald-400/30">
                🌱 Target Global
              </span>
              <h3 className="text-xl font-extrabold mt-4">Misi Hijau 2026</h3>
              <p className="text-emerald-100/80 text-xs mt-2 leading-relaxed">
                Target tahun ini adalah mengumpulkan total 5.000 botol plastik dan menjadikan SMK Telkom Malang sebagai Sekolah Adiwiyata Digital paling aktif!
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="flex justify-between text-xs font-bold text-emerald-200 mb-1">
                <span>Progress Pencapaian</span>
                <span>68%</span>
              </div>
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                <div
                  className="h-full bg-lime-400 rounded-full"
                  style={{ width: "68%" }}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}