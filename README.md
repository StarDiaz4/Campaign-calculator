# 🎲 Campaign Companion - Beginner's Guide

Welcome! This is a simple D&D encounter calculator built with modern web technologies.

## What You're Looking At

This is a **Next.js** web application. Think of it as a website that helps Dungeon Masters figure out if their combat encounters are balanced.

### The Tech Stack (What Everything Is)

- **Next.js** - A framework that makes building websites easier (built on top of React)
- **React** - A JavaScript library for building user interfaces
- **TypeScript** - JavaScript with types (helps catch bugs before they happen)
- **Tailwind CSS** - A way to style websites using simple class names

## Project Structure

```
campaign-companion/
├── app/
│   ├── page.tsx          ← The homepage (what you see when you visit the site)
│   └── layout.tsx        ← Wrapper around all pages
├── lib/
│   └── encounter.ts      ← The D&D math logic (encounter calculator)
├── package.json          ← Lists all the dependencies (libraries we use)
└── README.md            ← You are here!
```

## How to Run This Locally

1. **Install dependencies** (download all the libraries we need):
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and go to:
   ```
   http://localhost:3000
   ```

You should see the encounter calculator!

## How It Works (Step by Step)

### 1. The Calculator Logic (`lib/encounter.ts`)

This file contains the D&D 5e rules for encounter difficulty:
- **Thresholds**: How much XP a party can handle (based on character levels)
- **Multipliers**: More monsters = harder fight (even if they're weak)
- **Math**: Compares total monster XP to what the party can handle

### 2. The User Interface (`app/page.tsx`)

This file creates what you see on the screen:
- **Input fields**: Where you type party levels and monster XP
- **Calculate button**: Triggers the math
- **Results display**: Shows the difficulty rating (Easy, Medium, Hard, Deadly)

### 3. How They Connect

```
User types data → Click button → Run calculateEncounter() → Show results
```

## Key Concepts to Learn

### React State
```typescript
const [partyLevels, setPartyLevels] = useState("3, 3, 3, 4");
```
This is how React "remembers" data. When you update it (using `setPartyLevels`), the screen re-renders.

### Event Handlers
```typescript
onClick={handleCalculate}
```
This connects a button click to a function that runs when clicked.

### TypeScript Types
```typescript
function calculateEncounter(
  partyLevels: number[],
  monsterXps: number[]
)
```
The `: number[]` tells TypeScript "this should be an array of numbers." It helps catch mistakes!

## Next Steps (Ideas to Learn More)

1. **Change the styling**: Try modifying the Tailwind classes in `page.tsx`
2. **Add more levels**: The calculator only has levels 1-5. Add more to the `THRESHOLDS` object!
3. **Add validation**: What happens if someone types letters instead of numbers?
4. **Create a new page**: Try making an "About" page

## Common Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Check for code problems
```

## Questions to Explore

- What happens when you change a className in `page.tsx`?
- Can you add a new difficulty threshold (like "Very Easy")?
- What if you wanted to save encounter history?

## Resources for Learning

- [Next.js Documentation](https://nextjs.org/docs)
- [React Tutorial](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

---

**Remember**: The best way to learn is by changing things and seeing what happens. Break stuff! That's how you learn. 🚀
