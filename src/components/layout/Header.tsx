"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Code2, Moon, Sun, Menu, X } from "lucide-react";

const tools = [
  { href: "/tools/json-formatter", label: "JSON Formatter" },
  { href: "/tools/jwt-decoder", label: "JWT Decoder" },
  { href: "/tools/password-generator", label: "Password Generator" },
  { href: "/tools/uuid-generator", label: "UUID Generator" },
  { href: "/tools/base64-encoder", label: "Base64 Encoder" },
];

export default function Header() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") { setDark(true); document.documentElement.classList.add("dark"); }
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <Code2 className="w-5 h-5 text-blue-500" />
          ToolsForDev
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {tools.map(t => (
            <Link key={t.href} href={t.href}
              className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 px-3 py-1.5 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 transition">
              {t.label}
            </Link>
          ))}
          <Link href="/blog" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-500 px-3 py-1.5">Blog</Link>
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={toggleDark} className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2">
          {tools.map(t => (
            <Link key={t.href} href={t.href} onClick={() => setMenuOpen(false)}
              className="block py-2 text-sm text-slate-600 dark:text-slate-400">
              {t.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}