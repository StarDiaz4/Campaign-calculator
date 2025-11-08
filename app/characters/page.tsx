/**
 * CHARACTER MANAGER PAGE - WITH COMBAT ESSENTIALS
 * 
 * This page lets you create and manage D&D characters with essential combat stats.
 * 
 * Features:
 * - Track HP (current, max, temporary)
 * - Track AC, Initiative, Speed
 * - Character class and level
 * - Export/Import system
 * - Auto-save to browser
 * 
 * Learning concepts:
 * - More complex state objects
 * - Default values
 * - Dropdown selects
 * - Form validation
 */

"use client";

import { useState, useEffect } from "react";

// TypeScript: Define what a Character looks like
type Character = {
  id: string;
  name: string;
  
  // Basic Info
  class: string;        // Fighter, Wizard, Rogue, etc.
  level: number;        // 1-20
  
  // Health
  maxHP: number;
  currentHP: number;
  tempHP: number;       // Temporary hit points (bonus HP that goes away first)
  
  // Combat Stats
  armorClass: number;   // AC - How hard you are to hit
  initiative: number;   // Initiative bonus - determines turn order
  speed: number;        // Movement speed in feet (usually 30)
};

// D&D 5e classes
const DND_CLASSES = [
  "Fighter", "Wizard", "Rogue", "Cleric", 
  "Barbarian", "Paladin", "Ranger", "Bard",
  "Druid", "Monk", "Sorcerer", "Warlock"
];

export default function CharacterManager() {
  // STATE: List of all characters
  const [characters, setCharacters] = useState<Character[]>([]);
  
  // STATE: Form inputs for creating a new character
  const [newName, setNewName] = useState("");
  const [newClass, setNewClass] = useState("Fighter");
  const [newLevel, setNewLevel] = useState(1);
  const [newMaxHP, setNewMaxHP] = useState(20);
  const [newAC, setNewAC] = useState(10);
  const [newInitiative, setNewInitiative] = useState(0);
  const [newSpeed, setNewSpeed] = useState(30);
  
  // STATE: Import/Export
  const [exportText, setExportText] = useState("");
  const [importText, setImportText] = useState("");
  const [showExport, setShowExport] = useState(false);
  const [showImport, setShowImport] = useState(false);

  /**
   * EFFECT: Load characters from localStorage when page loads
   */
  useEffect(() => {
    const saved = localStorage.getItem("dnd-characters");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setCharacters(parsed);
      } catch (e) {
        console.error("Failed to load characters:", e);
      }
    }
  }, []);

  /**
   * EFFECT: Save characters to localStorage whenever they change
   */
  useEffect(() => {
    if (characters.length > 0) {
      localStorage.setItem("dnd-characters", JSON.stringify(characters));
    }
  }, [characters]);

  /**
   * FUNCTION: Create a new character
   */
  const handleAddCharacter = () => {
    if (!newName.trim()) {
      alert("Please enter a character name!");
      return;
    }

    const newCharacter: Character = {
      id: Date.now().toString(),
      name: newName.trim(),
      class: newClass,
      level: newLevel,
      maxHP: newMaxHP,
      currentHP: newMaxHP, // Start at full health
      tempHP: 0,
      armorClass: newAC,
      initiative: newInitiative,
      speed: newSpeed,
    };

    setCharacters([...characters, newCharacter]);
    
    // Reset form to defaults
    setNewName("");
    setNewClass("Fighter");
    setNewLevel(1);
    setNewMaxHP(20);
    setNewAC(10);
    setNewInitiative(0);
    setNewSpeed(30);
  };

  /**
   * FUNCTION: Delete a character
   */
  const handleDeleteCharacter = (id: string) => {
    if (confirm("Delete this character?")) {
      setCharacters(characters.filter(char => char.id !== id));
    }
  };

  /**
   * FUNCTION: Update character's current HP
   */
  const handleUpdateHP = (id: string, newHP: number) => {
    setCharacters(characters.map(char => {
      if (char.id === id) {
        const clampedHP = Math.max(0, Math.min(newHP, char.maxHP));
        return { ...char, currentHP: clampedHP };
      }
      return char;
    }));
  };

  /**
   * FUNCTION: Update character's temp HP
   */
  const handleUpdateTempHP = (id: string, newTempHP: number) => {
    setCharacters(characters.map(char => {
      if (char.id === id) {
        return { ...char, tempHP: Math.max(0, newTempHP) };
      }
      return char;
    }));
  };

  /**
   * FUNCTION: Heal/Damage buttons
   */
  const adjustHP = (id: string, amount: number) => {
    const character = characters.find(c => c.id === id);
    if (character) {
      handleUpdateHP(id, character.currentHP + amount);
    }
  };

  /**
   * FUNCTION: Export characters to JSON
   */
  const handleExport = () => {
    const json = JSON.stringify(characters, null, 2);
    setExportText(json);
    setShowExport(true);
  };

  /**
   * FUNCTION: Import characters from JSON
   */
  const handleImport = () => {
    try {
      const imported = JSON.parse(importText);
      
      if (!Array.isArray(imported)) {
        throw new Error("Invalid format: must be an array");
      }
      
      const shouldReplace = confirm(
        "Replace all characters? (Cancel to add to existing)"
      );
      
      if (shouldReplace) {
        setCharacters(imported);
      } else {
        setCharacters([...characters, ...imported]);
      }
      
      setImportText("");
      setShowImport(false);
      alert("Characters imported successfully!");
    } catch (e) {
      alert("Invalid JSON format! Make sure you copied the entire text.");
      console.error("Import error:", e);
    }
  };

  /**
   * FUNCTION: Copy export text to clipboard
   */
  const copyToClipboard = () => {
    navigator.clipboard.writeText(exportText);
    alert("Copied to clipboard! Save this somewhere safe.");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-800 text-white p-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <h1 className="text-4xl font-bold mb-2 text-center">
          ⚔️ Character Manager
        </h1>
        <p className="text-green-200 text-center mb-8">
          Track your party with combat essentials - Export/Import to save
        </p>

        {/* Import/Export Buttons */}
        <div className="flex gap-4 mb-8 justify-center">
          <button
            onClick={handleExport}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded transition"
          >
            📤 Export Characters
          </button>
          <button
            onClick={() => setShowImport(true)}
            className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded transition"
          >
            📥 Import Characters
          </button>
        </div>

        {/* Export Modal */}
        {showExport && (
          <div className="bg-green-800 rounded-lg shadow-xl p-6 mb-6 border-2 border-green-600">
            <h2 className="text-xl font-semibold mb-4">Export Characters</h2>
            <p className="text-sm text-green-300 mb-3">
              Copy this text and save it somewhere safe!
            </p>
            <textarea
              value={exportText}
              readOnly
              className="w-full h-48 px-4 py-2 bg-green-900 rounded border border-green-700 font-mono text-sm mb-3"
            />
            <div className="flex gap-3">
              <button
                onClick={copyToClipboard}
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition"
              >
                📋 Copy to Clipboard
              </button>
              <button
                onClick={() => setShowExport(false)}
                className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded transition"
              >
                Close
              </button>
            </div>
          </div>
        )}

        {/* Import Modal */}
        {showImport && (
          <div className="bg-green-800 rounded-lg shadow-xl p-6 mb-6 border-2 border-green-600">
            <h2 className="text-xl font-semibold mb-4">Import Characters</h2>
            <p className="text-sm text-green-300 mb-3">
              Paste your exported JSON here:
            </p>
            <textarea
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="Paste your exported JSON here..."
              className="w-full h-48 px-4 py-2 bg-green-900 rounded border border-green-700 font-mono text-sm mb-3"
            />
            <div className="flex gap-3">
              <button
                onClick={handleImport}
                className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded transition"
              >
                Import
              </button>
              <button
                onClick={() => setShowImport(false)}
                className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded transition"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Add New Character Form */}
        <div className="bg-green-800 rounded-lg shadow-xl p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Add New Character</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddCharacter()}
                placeholder="Aragorn"
                className="w-full px-4 py-2 bg-green-700 rounded border border-green-600 focus:border-green-400 focus:outline-none"
              />
            </div>

            {/* Class */}
            <div>
              <label className="block text-sm font-medium mb-2">Class</label>
              <select
                value={newClass}
                onChange={(e) => setNewClass(e.target.value)}
                className="w-full px-4 py-2 bg-green-700 rounded border border-green-600 focus:border-green-400 focus:outline-none"
              >
                {DND_CLASSES.map(cls => (
                  <option key={cls} value={cls}>{cls}</option>
                ))}
              </select>
            </div>

            {/* Level */}
            <div>
              <label className="block text-sm font-medium mb-2">Level</label>
              <input
                type="number"
                min="1"
                max="20"
                value={newLevel}
                onChange={(e) => setNewLevel(parseInt(e.target.value) || 1)}
                className="w-full px-4 py-2 bg-green-700 rounded border border-green-600 focus:border-green-400 focus:outline-none"
              />
            </div>

            {/* Max HP */}
            <div>
              <label className="block text-sm font-medium mb-2">Max HP</label>
              <input
                type="number"
                min="1"
                max="999"
                value={newMaxHP}
                onChange={(e) => setNewMaxHP(parseInt(e.target.value) || 20)}
                className="w-full px-4 py-2 bg-green-700 rounded border border-green-600 focus:border-green-400 focus:outline-none"
              />
            </div>

            {/* Armor Class */}
            <div>
              <label className="block text-sm font-medium mb-2">Armor Class (AC)</label>
              <input
                type="number"
                min="1"
                max="30"
                value={newAC}
                onChange={(e) => setNewAC(parseInt(e.target.value) || 10)}
                className="w-full px-4 py-2 bg-green-700 rounded border border-green-600 focus:border-green-400 focus:outline-none"
              />
            </div>

            {/* Initiative */}
            <div>
              <label className="block text-sm font-medium mb-2">Initiative Bonus</label>
              <input
                type="number"
                min="-5"
                max="10"
                value={newInitiative}
                onChange={(e) => setNewInitiative(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2 bg-green-700 rounded border border-green-600 focus:border-green-400 focus:outline-none"
              />
            </div>

            {/* Speed */}
            <div>
              <label className="block text-sm font-medium mb-2">Speed (ft)</label>
              <input
                type="number"
                min="0"
                max="100"
                step="5"
                value={newSpeed}
                onChange={(e) => setNewSpeed(parseInt(e.target.value) || 30)}
                className="w-full px-4 py-2 bg-green-700 rounded border border-green-600 focus:border-green-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Add Button */}
          <button
            onClick={handleAddCharacter}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded transition"
          >
            Add Character
          </button>
        </div>

        {/* Character List */}
        {characters.length === 0 ? (
          <div className="text-center py-12 text-green-300">
            <p className="text-xl mb-2">No characters yet!</p>
            <p className="text-sm">Add a character above or import existing ones.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {characters.map((character) => {
              const hpPercent = (character.currentHP / character.maxHP) * 100;
              const isLowHP = hpPercent <= 25;
              const isMediumHP = hpPercent > 25 && hpPercent <= 50;

              return (
                <div
                  key={character.id}
                  className="bg-green-800 rounded-lg shadow-xl p-6"
                >
                  {/* Character Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-2xl font-bold">{character.name}</h3>
                      <p className="text-green-300">{character.class} • Level {character.level}</p>
                    </div>
                    <button
                      onClick={() => handleDeleteCharacter(character.id)}
                      className="text-red-400 hover:text-red-300 text-sm"
                    >
                      🗑️ Delete
                    </button>
                  </div>

                  {/* Combat Stats Row */}
                  <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                    <div className="bg-green-900 rounded p-2">
                      <div className="text-xs text-green-400">AC</div>
                      <div className="text-2xl font-bold">{character.armorClass}</div>
                    </div>
                    <div className="bg-green-900 rounded p-2">
                      <div className="text-xs text-green-400">Initiative</div>
                      <div className="text-2xl font-bold">
                        {character.initiative >= 0 ? '+' : ''}{character.initiative}
                      </div>
                    </div>
                    <div className="bg-green-900 rounded p-2">
                      <div className="text-xs text-green-400">Speed</div>
                      <div className="text-2xl font-bold">{character.speed} ft</div>
                    </div>
                  </div>

                  {/* Temporary HP (if any) */}
                  {character.tempHP > 0 && (
                    <div className="mb-2 bg-blue-900 rounded p-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-blue-300">Temporary HP</span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleUpdateTempHP(character.id, character.tempHP - 1)}
                            className="bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs"
                          >
                            -1
                          </button>
                          <span className="text-xl font-bold text-blue-300">{character.tempHP}</span>
                          <button
                            onClick={() => handleUpdateTempHP(character.id, 0)}
                            className="bg-gray-600 hover:bg-gray-700 px-2 py-1 rounded text-xs"
                          >
                            Clear
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Add Temp HP button if zero */}
                  {character.tempHP === 0 && (
                    <button
                      onClick={() => {
                        const amount = prompt("Add how much temporary HP?", "5");
                        if (amount) handleUpdateTempHP(character.id, parseInt(amount) || 0);
                      }}
                      className="mb-2 w-full bg-blue-800 hover:bg-blue-700 py-1 rounded text-sm"
                    >
                      + Add Temporary HP
                    </button>
                  )}

                  {/* HP Display */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-green-300">Hit Points</span>
                      <span className={`text-2xl font-bold ${
                        isLowHP ? "text-red-400" : 
                        isMediumHP ? "text-yellow-400" : 
                        "text-green-400"
                      }`}>
                        {character.currentHP} / {character.maxHP}
                      </span>
                    </div>

                    {/* HP Bar */}
                    <div className="w-full bg-green-900 rounded-full h-4 overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          isLowHP ? "bg-red-500" :
                          isMediumHP ? "bg-yellow-500" :
                          "bg-green-500"
                        }`}
                        style={{ width: `${hpPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* HP Controls */}
                  <div className="flex gap-2 items-center flex-wrap">
                    {/* Damage Buttons */}
                    <button
                      onClick={() => adjustHP(character.id, -10)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm transition"
                    >
                      -10
                    </button>
                    <button
                      onClick={() => adjustHP(character.id, -5)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm transition"
                    >
                      -5
                    </button>
                    <button
                      onClick={() => adjustHP(character.id, -1)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm transition"
                    >
                      -1
                    </button>

                    {/* Manual HP Input */}
                    <input
                      type="number"
                      min="0"
                      max={character.maxHP}
                      value={character.currentHP}
                      onChange={(e) => handleUpdateHP(character.id, parseInt(e.target.value) || 0)}
                      className="w-20 px-3 py-1 bg-green-700 rounded border border-green-600 text-center"
                    />

                    {/* Heal Buttons */}
                    <button
                      onClick={() => adjustHP(character.id, 1)}
                      className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition"
                    >
                      +1
                    </button>
                    <button
                      onClick={() => adjustHP(character.id, 5)}
                      className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition"
                    >
                      +5
                    </button>
                    <button
                      onClick={() => adjustHP(character.id, 10)}
                      className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition"
                    >
                      +10
                    </button>

                    {/* Full Heal */}
                    <button
                      onClick={() => handleUpdateHP(character.id, character.maxHP)}
                      className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-sm transition ml-auto"
                    >
                      Full Heal
                    </button>
                  </div>

                  {/* Status Warning */}
                  {character.currentHP === 0 && (
                    <div className="mt-3 text-red-400 font-semibold text-center">
                      💀 UNCONSCIOUS
                    </div>
                  )}
                  {isLowHP && character.currentHP > 0 && (
                    <div className="mt-3 text-yellow-400 font-semibold text-center">
                      ⚠️ LOW HEALTH
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Info Footer */}
        <div className="mt-8 text-center text-sm text-green-300">
          <p>💾 Characters auto-save to your browser</p>
          <p>📤 Use Export to backup, 📥 Use Import to restore</p>
        </div>
      </div>
    </div>
  );
}
