/**
 * ENCOUNTER CALCULATOR COMPONENT
 * Now works as part of the unified dashboard
 */

"use client";

import { useState } from "react";
import { calculateEncounter } from "@/lib/encounter";

export default function EncounterCalculator() {
  const [partyLevels, setPartyLevels] = useState("3, 3, 3, 4");
  const [monsterXps, setMonsterXps] = useState("200, 450");
  const [result, setResult] = useState<any>(null);

  const handleCalculate = () => {
    const levels = partyLevels.split(",").map((s) => parseInt(s.trim()));
    const xps = monsterXps.split(",").map((s) => parseInt(s.trim()));
    
    const calculationResult = calculateEncounter(levels, xps);
    setResult(calculationResult);
  };

  return (
    <div className="p-8 bg-gradient-to-b from-slate-900 to-slate-800 min-h-full">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <h1 className="text-4xl font-bold mb-2 text-center text-white">
          ⚡ Encounter Calculator
        </h1>
        <p className="text-slate-300 text-center mb-8">
          D&D 5e Encounter Difficulty
        </p>

        {/* Input Card */}
        <div className="bg-slate-800 rounded-lg shadow-xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-white">Party & Monsters</h2>
          
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2 text-white">
              Party Levels (comma-separated)
            </label>
            <input
              type="text"
              value={partyLevels}
              onChange={(e) => setPartyLevels(e.target.value)}
              placeholder="3, 3, 3, 4"
              className="w-full px-4 py-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-blue-500 focus:outline-none"
            />
            <p className="text-xs text-slate-400 mt-1">
              Example: "3, 3, 4" = three level 3 characters and one level 4
            </p>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium mb-2 text-white">
              Monster XP Values (comma-separated)
            </label>
            <input
              type="text"
              value={monsterXps}
              onChange={(e) => setMonsterXps(e.target.value)}
              placeholder="200, 450"
              className="w-full px-4 py-2 bg-slate-700 text-white rounded border border-slate-600 focus:border-blue-500 focus:outline-none"
            />
            <p className="text-xs text-slate-400 mt-1">
              Example: "200, 450, 450" = one 200 XP monster and two 450 XP monsters
            </p>
          </div>

          <button
            onClick={handleCalculate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded transition"
          >
            Calculate Difficulty
          </button>
        </div>

        {/* Results Card */}
        {result && (
          <div className="bg-slate-800 rounded-lg shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4 text-white">Results</h2>
            
            <div className="mb-6">
              <div className={`
                text-3xl font-bold text-center py-4 px-6 rounded-lg
                ${result.difficulty === "Deadly" ? "bg-red-600" : ""}
                ${result.difficulty === "Hard" ? "bg-orange-600" : ""}
                ${result.difficulty === "Medium" ? "bg-yellow-600" : ""}
                ${result.difficulty === "Easy" ? "bg-green-600" : ""}
                ${result.difficulty === "Trivial" ? "bg-blue-600" : ""}
              `}>
                {result.difficulty}
              </div>
            </div>

            <div className="space-y-3 text-sm text-white">
              <div className="flex justify-between">
                <span className="text-slate-400">Monster Count:</span>
                <span className="font-semibold">{result.monsterCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Monster XP:</span>
                <span className="font-semibold">{result.totalMonsterXp}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Encounter Multiplier:</span>
                <span className="font-semibold">{result.multiplier}x</span>
              </div>
              <div className="flex justify-between border-t border-slate-700 pt-3">
                <span className="text-slate-400">Adjusted XP:</span>
                <span className="font-bold text-lg">{result.adjustedXp}</span>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-700">
                <p className="text-slate-400 mb-2">Party Thresholds:</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>Easy: {result.partyThresholds.easy}</div>
                  <div>Medium: {result.partyThresholds.medium}</div>
                  <div>Hard: {result.partyThresholds.hard}</div>
                  <div>Deadly: {result.partyThresholds.deadly}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
