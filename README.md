# 🃏 Joc De Cartes Vue

A **card battle game** built with Vue 3, inspired by Pokémon-style card mechanics. Create your own characters with custom stats, types, and moves — then pit them against each other in a turn-based fight arena!

## ✨ Features

- **Character Creation** — Design characters using a form styled like a collectible card. Choose name, sprite, types, stats (HP, attack, defense, speed), and up to 4 moves from a catalog of 120.
- **Character Selection** — Browse all created characters stored via a REST API. Select two to battle.
- **Fight Arena** — Turn-based combat with type effectiveness, STAB bonus, accuracy rolls, and damage calculations. Cards are displayed on a battlefield background.
- **18 Pokémon Types** — Full type chart with strengths, weaknesses, and immunities.
- **120 Moves Catalog** — Each move has a type, power, and accuracy.
- **Responsive Design** — Adapts to desktop and mobile screens.
- **REST API Integration** — Characters are persisted via [Retool API](https://retoolapi.dev/).

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Vue 3](https://vuejs.org/) | Frontend framework (Composition API + `<script setup>`) |
| [Vue Router](https://router.vuejs.org/) | Client-side routing |
| [Vite](https://vite.dev/) | Build tool & dev server |
| [Retool API](https://retoolapi.dev/) | REST API for character storage |

## 📁 Project Structure

```
src/
├── App.vue                        # Root component with navigation bar
├── main.js                        # App entry point
├── selectionState.js              # Shared state for selected characters
├── components/
│   └── CharacterCard.vue          # Reusable card component with type gradients
├── data/
│   └── moves.json                 # Catalog of 120 moves (sorted alphabetically)
├── router/
│   └── index.js                   # Route definitions
└── views/
    ├── CharacterCreationView.vue  # Card-styled creation form
    ├── CharacterSelectionView.vue # Browse & select characters
    └── FightArenaView.vue         # Turn-based battle arena
```

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v20.19+ or v22.12+

### Installation

```sh
npm install
```

### Development

```sh
npm run dev
```

### Build for Production

```sh
npm run build
```

### Deploy to GitHub Pages

```sh
npm run deploy
```

## 🎮 How to Play

1. **Create** characters in the Creation page — fill in stats, choose types and moves.
2. **Select** two characters from the Selection page.
3. **Battle!** — The faster character attacks first. Pick moves each turn. Type advantages and STAB bonuses affect damage. The battle ends when one character's HP reaches 0.

## ⚔️ Battle Mechanics

- **Damage formula**: `power × (attack / 50) × STAB × type effectiveness × defense modifier`
- **STAB** (Same Type Attack Bonus): ×1.5 when the move type matches the attacker's type
- **Type effectiveness**: ×2 (super effective), ×0.5 (not very effective), ×0 (immune)
- **Accuracy**: Each move has an accuracy %. A random roll determines if the attack hits.
- **Turn order**: The character with higher speed attacks first.

## 📄 License

This project was created as a school assignment for *Desenvolupament Web en Entorn Client* at EU Gimbernat.
