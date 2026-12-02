
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-8 py-4 shadow-sm">

      {/* Kampora logo */}
      <Link href="/" className="text-2xl font-bold text-[#0B2D6B]">
        Kampora
      </Link>

      {/* Navigation links */}
      <ul className="flex list-none items-center gap-8 font-medium text-[#0B2D6B]">
        <li>
          <Link href="/">Home</Link>
        </li>

        <li>
          <Link href="/accommodation">Accommodation</Link>
        </li>

        <li>
          <Link href="/marketplace">Marketplace</Link>
        </li>

        <li>
          <Link href="/lost-and-found">Lost & Found</Link>
        </li>

        <li>
          <Link href="/community">Student Community</Link>
        </li>
      </ul>

      {/* Login and Sign Up */}
      <div className="flex items-center gap-3">
        <Link
          href="/login"
          className="rounded-full border border-[#0B2D6B] px-5 py-2 text-[#0B2D6B] transition-all duration-300 hover:border-[#10B981] hover:text-[#10B981]"
        >
          Login
        </Link>

        <Link
          href="/signup"
          className="rounded-full bg-[#10B981] px-5 py-2 text-white transition-all duration-300 hover:scale-105 hover:bg-emerald-600"
        >
          Sign Up
        </Link>
      </div>

    </nav>
  );
}
