/**
 * DICE ROLLER PAGE
 * 
 * This page lets you roll D&D dice OR manually enter results.
 * Great for learning about:
 * - Multiple state variables
 * - Random number generation
 * - Conditional rendering (showing/hiding the manual input)
 * - Working with arrays
 */

"use client";

import { useState } from "react";

export default function DiceRoller() {
  // STATE: Remember the dice configuration
  const [diceType, setDiceType] = useState(20); // d20, d12, d10, etc.
  const [numberOfDice, setNumberOfDice] = useState(1); // How many dice to roll
  const [modifier, setModifier] = useState(0); // +/- to add to the roll
  
  // STATE: Remember the results
  const [rolls, setRolls] = useState<number[]>([]); // Individual dice results
  const [total, setTotal] = useState<number | null>(null); // Total with modifier
  
  // STATE: Manual input mode
  const [manualMode, setManualMode] = useState(false); // Toggle between roll/manual
  const [manualInput, setManualInput] = useState(""); // What user types manually

  /**
   * FUNCTION: Roll the dice randomly
   * This generates random numbers based on the dice type
   */
  const handleRoll = () => {
    const newRolls: number[] = [];
    
    // Roll each die
    for (let i = 0; i < numberOfDice; i++) {
      // Random number between 1 and diceType
      // Math.random() gives 0 to 0.999...
      // Multiply by diceType and add 1 to get 1 to diceType
      const roll = Math.floor(Math.random() * diceType) + 1;
      newRolls.push(roll);
    }
    
    // Calculate total: sum of rolls + modifier
    const sum = newRolls.reduce((acc, roll) => acc + roll, 0);
    const totalWithModifier = sum + modifier;
    
    // Update state
    setRolls(newRolls);
    setTotal(totalWithModifier);
  };

  /**
   * FUNCTION: Handle manual input
   * User can type their own dice results (like from physical dice)
   */
  const handleManualSubmit = () => {
    // Parse the input: "5, 12, 8" becomes [5, 12, 8]
    const manualRolls = manualInput
      .split(",")
      .map(s => parseInt(s.trim()))
      .filter(n => !isNaN(n)); // Remove any invalid numbers
    
    if (manualRolls.length === 0) {
      alert("Please enter valid numbers separated by commas");
      return;
    }
    
    // Calculate total
    const sum = manualRolls.reduce((acc, roll) => acc + roll, 0);
    const totalWithModifier = sum + modifier;
    
    // Update state
    setRolls(manualRolls);
    setTotal(totalWithModifier);
  };

  /**
   * FUNCTION: Clear all results
   */
  const handleClear = () => {
    setRolls([]);
    setTotal(null);
    setManualInput("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 to-purple-800 text-white p-8">
      <div className="max-w-2xl mx-auto">
        
        {/* Header */}
        <h1 className="text-4xl font-bold mb-2 text-center">
          🎲 Dice Roller
        </h1>
        <p className="text-purple-200 text-center mb-8">
          Roll virtual dice or enter your own results
        </p>

        {/* Dice Configuration Card */}
        <div className="bg-purple-800 rounded-lg shadow-xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Configure Your Roll</h2>
          
          {/* Number of Dice */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Number of Dice
            </label>
            <input
              type="number"
              min="1"
              max="20"
              value={numberOfDice}
              onChange={(e) => setNumberOfDice(parseInt(e.target.value) || 1)}
              className="w-full px-4 py-2 bg-purple-700 rounded border border-purple-600 focus:border-purple-400 focus:outline-none"
            />
          </div>

          {/* Dice Type */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Dice Type
            </label>
            <select
              value={diceType}
              onChange={(e) => setDiceType(parseInt(e.target.value))}
              className="w-full px-4 py-2 bg-purple-700 rounded border border-purple-600 focus:border-purple-400 focus:outline-none"
            >
              <option value={4}>d4 (4-sided)</option>
              <option value={6}>d6 (6-sided)</option>
              <option value={8}>d8 (8-sided)</option>
              <option value={10}>d10 (10-sided)</option>
              <option value={12}>d12 (12-sided)</option>
              <option value={20}>d20 (20-sided)</option>
              <option value={100}>d100 (percentile)</option>
            </select>
          </div>

          {/* Modifier */}
          <div className="mb-6">
            <label className="block text-sm font-medium mb-2">
              Modifier (+/-)
            </label>
            <input
              type="number"
              value={modifier}
              onChange={(e) => setModifier(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2 bg-purple-700 rounded border border-purple-600 focus:border-purple-400 focus:outline-none"
            />
            <p className="text-xs text-purple-300 mt-1">
              Example: +5 for a skill bonus, -2 for a penalty
            </p>
          </div>

          {/* Mode Toggle */}
          <div className="mb-4 flex items-center justify-between">
            <span className="text-sm font-medium">Manual Input Mode</span>
            <button
              onClick={() => setManualMode(!manualMode)}
              className={`px-4 py-2 rounded transition ${
                manualMode 
                  ? "bg-green-600 hover:bg-green-700" 
                  : "bg-purple-600 hover:bg-purple-700"
              }`}
            >
              {manualMode ? "ON" : "OFF"}
            </button>
          </div>

          {/* Manual Input (only shows when manual mode is ON) */}
          {manualMode && (
            <div className="mb-4 p-4 bg-purple-900 rounded">
              <label className="block text-sm font-medium mb-2">
                Enter Dice Results (comma-separated)
              </label>
              <input
                type="text"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder="5, 12, 18"
                className="w-full px-4 py-2 bg-purple-700 rounded border border-purple-600 focus:border-purple-400 focus:outline-none mb-2"
              />
              <p className="text-xs text-purple-300">
                Example: "5, 12, 18" for three dice showing 5, 12, and 18
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3">
            {!manualMode ? (
              <button
                onClick={handleRoll}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded transition"
              >
                🎲 Roll {numberOfDice}d{diceType}
              </button>
            ) : (
              <button
                onClick={handleManualSubmit}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded transition"
              >
                ✍️ Submit Manual Results
              </button>
            )}
            
            {rolls.length > 0 && (
              <button
                onClick={handleClear}
                className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded transition"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Results Card (only shows after rolling) */}
        {rolls.length > 0 && total !== null && (
          <div className="bg-purple-800 rounded-lg shadow-xl p-6">
            <h2 className="text-xl font-semibold mb-4">Results</h2>
            
            {/* Individual Dice */}
            <div className="mb-4">
              <p className="text-sm text-purple-300 mb-2">Individual Rolls:</p>
              <div className="flex flex-wrap gap-2">
                {rolls.map((roll, index) => (
                  <div
                    key={index}
                    className="bg-purple-900 px-4 py-2 rounded text-2xl font-bold"
                  >
                    {roll}
                  </div>
                ))}
              </div>
            </div>

            {/* Sum before modifier */}
            <div className="mb-2 text-purple-300">
              <span className="text-sm">Sum: {rolls.reduce((a, b) => a + b, 0)}</span>
              {modifier !== 0 && (
                <span className="text-sm ml-2">
                  {modifier > 0 ? "+" : ""}{modifier} = 
                </span>
              )}
            </div>

            {/* Total */}
            <div className="text-center py-6">
              <div className="text-6xl font-bold text-green-400">
                {total}
              </div>
              <div className="text-sm text-purple-300 mt-2">
                Total Result
              </div>
            </div>

            {/* Critical Hit/Fail for d20 */}
            {diceType === 20 && rolls.length === 1 && (
              <div className="mt-4 text-center">
                {rolls[0] === 20 && (
                  <div className="text-green-400 font-bold text-xl">
                    🎉 CRITICAL HIT! 🎉
                  </div>
                )}
                {rolls[0] === 1 && (
                  <div className="text-red-400 font-bold text-xl">
                    💀 CRITICAL FAIL! 💀
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Learning Resources */}
        <div className="mt-8 text-center text-sm text-purple-300">
          <p>💡 Try switching between Roll and Manual modes!</p>
        </div>
      </div>
    </div>
  );
}
