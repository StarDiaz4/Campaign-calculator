/**
 * NAVIGATION COMPONENT
 * 
 * This component appears at the top of every page.
 * It lets you navigate between different tools.
 * 
 * Learning concepts:
 * - Components (reusable UI pieces)
 * - Links (navigation in Next.js)
 * - Props (we'll use this later)
 */

"use client";

import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="bg-slate-900 border-b border-slate-700 mb-8">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Title */}
          <Link href="/" className="text-xl font-bold hover:text-blue-400 transition">
            ⚔️ Campaign Companion
          </Link>

          {/* Navigation Links */}
          <div className="flex gap-6">
            <Link 
              href="/dashboard" 
              className="hover:text-blue-400 transition font-semibold"
            >
              🏠 Dashboard
            </Link>
            <Link 
              href="/" 
              className="hover:text-blue-400 transition"
            >
              Encounter Calculator
            </Link>
            <Link 
              href="/dice" 
              className="hover:text-blue-400 transition"
            >
              🎲 Dice Roller
            </Link>
            <Link 
              href="/characters" 
              className="hover:text-blue-400 transition"
            >
              ⚔️ Characters
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
