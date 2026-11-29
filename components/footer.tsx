import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative z-10 mt-12 border-t border-emerald-200/60 bg-white/75 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2.5 text-center sm:text-left">
          <span className="w-7 h-7 rounded-full flex items-center justify-center overflow-hidden bg-emerald-600 shrink-0">
            <img
              src="/images/ECOPOINT.png"
              alt="EcoPoint"
              className="w-full h-full object-cover"
            />
          </span>
          <p className="text-xs sm:text-sm font-semibold text-gray-600">
            © 2026{" "}
            <span className="font-extrabold text-emerald-900">EcoPoint</span> •
            SMK Telkom Malang
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 text-xs font-bold text-gray-500">
          <Link href="/" className="hover:text-emerald-600 transition">
            Dashboard
          </Link>
          <Link href="/challenge" className="hover:text-emerald-600 transition">
            Challenges
          </Link>
          <Link href="/community" className="hover:text-emerald-600 transition">
            Community
          </Link>
          <Link href="/impact" className="hover:text-emerald-600 transition">
            Impact
          </Link>
          <Link href="/profile" className="hover:text-emerald-600 transition">
            Profile
          </Link>
        </div>
      </div>
    </footer>
  );
}