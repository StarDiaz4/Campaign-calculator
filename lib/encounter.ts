/**
 * ENCOUNTER CALCULATOR FOR D&D 5E
 * 
 * What this does:
 * In D&D, the Dungeon Master needs to know if a fight will be too easy or too hard.
 * This calculator uses the official rules from the Dungeon Master's Guide to figure that out.
 * 
 * How it works:
 * 1. Each monster has an XP (experience point) value based on how dangerous it is
 * 2. More monsters = harder fight (even if they're weak individually)
 * 3. We compare the total XP to what the party can handle
 */

// These are the official D&D 5e difficulty thresholds per player level
// For example, a level 1 character can handle 25 XP for an "Easy" fight
const THRESHOLDS = {
  1: { easy: 25, medium: 50, hard: 75, deadly: 100 },
  2: { easy: 50, medium: 100, hard: 150, deadly: 200 },
  3: { easy: 75, medium: 150, hard: 225, deadly: 400 },
  4: { easy: 125, medium: 250, hard: 375, deadly: 500 },
  5: { easy: 250, medium: 500, hard: 750, deadly: 1100 },
  // We can add more levels later (goes up to level 20)
};

/**
 * This multiplier makes fights harder when there are MORE monsters
 * Why? Because action economy - more monsters = more attacks per round
 */
function getEncounterMultiplier(monsterCount: number): number {
  if (monsterCount === 1) return 1.0;      // 1 monster = no change
  if (monsterCount === 2) return 1.5;      // 2 monsters = 50% harder
  if (monsterCount <= 6) return 2.0;       // 3-6 monsters = twice as hard
  if (monsterCount <= 10) return 2.5;      // 7-10 monsters = 2.5x harder
  if (monsterCount <= 14) return 3.0;      // 11-14 monsters = 3x harder
  return 4.0;                               // 15+ monsters = 4x harder!
}

/**
 * Main calculator function
 * 
 * @param partyLevels - Array of player character levels, e.g., [3, 3, 4, 2] for a party of 4
 * @param monsterXps - Array of XP values for each monster, e.g., [200, 450, 450]
 * @returns Object with difficulty rating and XP calculations
 */
export function calculateEncounter(
  partyLevels: number[],
  monsterXps: number[]
) {
  // Step 1: Add up all the monster XP values
  const totalMonsterXp = monsterXps.reduce((sum, xp) => sum + xp, 0);
  
  // Step 2: Apply the multiplier based on how many monsters there are
  const multiplier = getEncounterMultiplier(monsterXps.length);
  const adjustedXp = Math.floor(totalMonsterXp * multiplier);
  
  // Step 3: Calculate what the party can handle
  // We look up each player's thresholds and add them together
  const partyThresholds = {
    easy: 0,
    medium: 0,
    hard: 0,
    deadly: 0,
  };
  
  for (const level of partyLevels) {
    const threshold = THRESHOLDS[level as keyof typeof THRESHOLDS];
    if (threshold) {
      partyThresholds.easy += threshold.easy;
      partyThresholds.medium += threshold.medium;
      partyThresholds.hard += threshold.hard;
      partyThresholds.deadly += threshold.deadly;
    }
  }
  
  // Step 4: Compare adjusted XP to party thresholds to get difficulty
  let difficulty = "Trivial";
  if (adjustedXp >= partyThresholds.deadly) {
    difficulty = "Deadly";
  } else if (adjustedXp >= partyThresholds.hard) {
    difficulty = "Hard";
  } else if (adjustedXp >= partyThresholds.medium) {
    difficulty = "Medium";
  } else if (adjustedXp >= partyThresholds.easy) {
    difficulty = "Easy";
  }
  
  // Return all the info so we can display it
  return {
    totalMonsterXp,
    monsterCount: monsterXps.length,
    multiplier,
    adjustedXp,
    partyThresholds,
    difficulty,
  };
}
