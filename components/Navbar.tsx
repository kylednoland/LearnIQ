"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "./ThemeProvider";

const links = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/profile", label: "Profile", icon: "👤" },
  { href: "/skills", label: "Skills", icon: "🎯" },
  { href: "/learn", label: "Learn", icon: "📚" },
  { href: "/trending", label: "Trending", icon: "🔥" },
  { href: "/network", label: "Network", icon: "🤝" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-700/50">
      <div className="max-w-5xl mx-auto px-4 flex items-center h-14 justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-bold text-xl bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
            ✦ LearnIQ
          </Link>
          <div className="hidden md:flex gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-all ${
                  pathname === link.href
                    ? "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <span className="mr-1">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <button
          onClick={toggle}
          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? "☀️" : "🌙"}
        </button>
      </div>
      {/* Mobile nav */}
      <div className="md:hidden flex gap-1 px-4 pb-2 overflow-x-auto">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-xs font-medium px-2.5 py-1 rounded-lg whitespace-nowrap transition-all ${
              pathname === link.href
                ? "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300"
                : "text-slate-500 dark:text-slate-400"
            }`}
          >
            {link.icon} {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
