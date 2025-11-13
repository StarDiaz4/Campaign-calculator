/**
 * UNIFIED DASHBOARD PAGE
 * 
 * This page combines all three tools into one interface:
 * - Character Manager
 * - Encounter Calculator
 * - Dice Roller
 * 
 * Uses a sidebar to switch between tools without page navigation.
 * 
 * Learning concepts:
 * - Component composition
 * - Conditional rendering based on state
 * - Sidebar navigation pattern
 * - Managing multiple features in one page
 */

"use client";

import { useState } from "react";
import CharacterManager from "./tools/CharacterManager";
import EncounterCalculator from "./tools/EncounterCalculator";
import DiceRoller from "./tools/DiceRoller";

type Tool = "characters" | "encounter" | "dice";

export default function Dashboard() {
  const [activeTool, setActiveTool] = useState<Tool>("characters");

  return (
    <div className="flex h-screen bg-slate-900 text-white overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-800 border-r border-slate-700 flex flex-col">
        {/* Logo/Header */}
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold">⚔️ Campaign Companion</h1>
          <p className="text-sm text-slate-400 mt-1">D&D 5e Tools</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <div className="space-y-2">
            <button
              onClick={() => setActiveTool("characters")}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTool === "characters"
                  ? "bg-green-600 text-white font-semibold"
                  : "bg-slate-700 hover:bg-slate-600 text-slate-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚔️</span>
                <div>
                  <div className="font-medium">Characters</div>
                  <div className="text-xs opacity-75">Track HP & stats</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => setActiveTool("encounter")}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTool === "encounter"
                  ? "bg-blue-600 text-white font-semibold"
                  : "bg-slate-700 hover:bg-slate-600 text-slate-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">⚡</span>
                <div>
                  <div className="font-medium">Encounter</div>
                  <div className="text-xs opacity-75">Calculate difficulty</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => setActiveTool("dice")}
              className={`w-full text-left px-4 py-3 rounded-lg transition ${
                activeTool === "dice"
                  ? "bg-purple-600 text-white font-semibold"
                  : "bg-slate-700 hover:bg-slate-600 text-slate-300"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">🎲</span>
                <div>
                  <div className="font-medium">Dice Roller</div>
                  <div className="text-xs opacity-75">Roll or enter results</div>
                </div>
              </div>
            </button>
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700 text-xs text-slate-400">
          <p>Campaign Companion v4</p>
          <p className="mt-1">Built with Next.js</p>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {activeTool === "characters" && <CharacterManager />}
        {activeTool === "encounter" && <EncounterCalculator />}
        {activeTool === "dice" && <DiceRoller />}
      </main>
    </div>
  );
}
