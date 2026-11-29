"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface HeaderProps {
  ep?: number;
  onNotify?: (msg: string) => void;
}

const navLinks = [
  { name: "Dashboard", href: "/" },
  { name: "Challenges", href: "/challenge" },
  { name: "Community", href: "/community" },
  { name: "Impact", href: "/impact" },
];

export default function Header({ ep, onNotify }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleBellClick = () => {
    if (onNotify) {
      onNotify("🔔 Belum ada notifikasi baru hari ini.");
    }
  };

  return (
    <div className="fixed top-4 left-0 right-0 z-40 flex flex-col items-center px-4">
      <nav className="w-full max-w-6xl bg-white/90 backdrop-blur-lg border border-emerald-100 rounded-full shadow-md px-5 md:px-8 py-3 flex justify-between items-center transition-all duration-300">
        <Link
          href="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 font-extrabold text-xl tracking-tight text-emerald-950"
        >
          <span className="w-9 h-9 rounded-full flex items-center justify-center overflow-hidden bg-gradient-to-tr from-emerald-600 to-lime-500 shadow-sm ring-2 ring-emerald-200">
            <img
              src="/images/ECOPOINT.png"
              alt="EcoPoint"
              className="w-full h-full object-cover"
            />
          </span>
          <span>
            Eco<span className="text-emerald-600">Point</span>
          </span>
        </Link>

        <div className="hidden md:flex gap-2 text-sm font-semibold text-gray-500 items-center">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-1.5 rounded-full transition ${
                  isActive
                    ? "text-emerald-700 bg-emerald-50 font-bold"
                    : "hover:text-emerald-600"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          {typeof ep === "number" && (
            <span className="hidden sm:inline-flex items-center bg-emerald-100/80 text-emerald-900 px-3 py-1 rounded-full text-xs font-extrabold border border-emerald-200">
              🪙 {ep.toLocaleString("id-ID")} EP
            </span>
          )}

          <button
            type="button"
            onClick={handleBellClick}
            aria-label="Notifikasi"
            className="relative p-2 rounded-full hover:bg-emerald-50 transition cursor-pointer"
          >
            <span>🔔</span>
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          <Link
            href="/profile"
            onClick={() => setMobileMenuOpen(false)}
            title="Buka Profil"
            className={`flex items-center gap-2 pl-1.5 pr-2.5 sm:pr-3 py-1 rounded-full border transition cursor-pointer ${
              pathname === "/profile"
                ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                : "bg-emerald-50/80 hover:bg-emerald-100/80 text-emerald-900 border-emerald-100"
            }`}
          >
            <img
              src="/images/batman.jpg"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover ring-2 ring-emerald-500"
              alt="Profile"
            />
            <span className="text-xs font-bold hidden sm:inline">Rayyan</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2 rounded-full bg-emerald-50 text-emerald-900 hover:bg-emerald-100 transition cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden w-full max-w-6xl mt-2 bg-white/95 backdrop-blur-lg border border-emerald-100 rounded-3xl shadow-xl p-4 flex flex-col gap-2">
          {navLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-2xl text-sm font-bold transition flex items-center justify-between ${
                  isActive
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-gray-700 hover:bg-emerald-50"
                }`}
              >
                <span>{item.name}</span>
                {isActive && <span>●</span>}
              </Link>
            );
          })}

          <Link
            href="/profile"
            onClick={() => setMobileMenuOpen(false)}
            className={`px-4 py-3 rounded-2xl text-sm font-bold transition flex items-center justify-between ${
              pathname === "/profile"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-emerald-800 bg-emerald-50/70 hover:bg-emerald-100/70"
            }`}
          >
            <span>Profil Saya</span>
            {pathname === "/profile" && <span>●</span>}
          </Link>
        </div>
      )}
    </div>
  );
}