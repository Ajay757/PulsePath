# PulsePath - Project Context

## Overview

PulsePath is a high-fidelity memory game being developed for SEG3125 (Analysis and Design of User Interfaces) at the University of Ottawa.

The game is designed around human memory, attention, perception, and visual design principles. It will be implemented using React and serve as the final prototype for Assignment 3.

The game should feel like a polished retro pixel-art game while maintaining strong usability, accessibility, and clear visual hierarchy.

---

# Assignment Requirements

The game must:

* Test human memory
* Include multiple difficulty levels
* Include configuration options
* Be interactive and playable
* Be developed using React
* Apply visual design principles
* Apply Gestalt principles
* Be linked to a portfolio website later

---

# Game Concept

PulsePath is a sequence memory game.

The game displays a sequence of buttons lighting up one after another.

The player must remember the sequence and repeat it by clicking the buttons in the correct order.

Each successful round increases the sequence length.

The goal is to reach the highest level possible before losing all lives.

---

# Core Gameplay Loop

1. User selects difficulty and theme.
2. User starts the game.
3. Game generates a sequence.
4. Sequence is displayed through animated button highlights.
5. User repeats the sequence.
6. Correct sequence:

   * Advance to next level.
   * Add one new step to sequence.
7. Incorrect sequence:

   * Lose one life.
   * Replay the same sequence.
8. When all lives are lost:

   * Show results screen.

---

# Lives System

Player starts with:

❤️ ❤️ ❤️

Rules:

* Incorrect sequence = lose 1 life.
* Same level is replayed.
* Sequence does not change.
* At 0 lives:

  * Game Over
  * Show results screen

---

# Difficulty Levels

## Beginner

Layout:

5 buttons displayed horizontally.

Example:

[1] [2] [3] [4] [5]

Starting sequence length:

3

Purpose:

Introduce the game.

---

## Intermediate

Layout:

8 buttons displayed horizontally.

Example:

[1] [2] [3] [4] [5] [6] [7] [8]

Starting sequence length:

4

Purpose:

Increase memory load.

---

## Advanced

Layout:

5x5 button grid.

25 total buttons.

Example:

[ ] [ ] [ ] [ ] [ ]
[ ] [ ] [ ] [ ] [ ]
[ ] [ ] [ ] [ ] [ ]
[ ] [ ] [ ] [ ] [ ]
[ ] [ ] [ ] [ ] [ ]

Starting sequence length:

5

Purpose:

Require both sequence memory and spatial memory.

---

# Level Progression

Each successful round:

* Increases level by 1
* Adds one new element to the sequence

Example:

Level 1 → sequence length 3

Level 2 → sequence length 4

Level 3 → sequence length 5

Level 4 → sequence length 6

etc.

---

# Configuration Options

## Theme Selection

Users can choose one of the following visual themes.

### Forest Adventure

* Green color palette
* Warm earthy tones
* Relaxing atmosphere

### Dungeon

* Dark background
* Purple accents
* Neon glow effects
* Competitive atmosphere

### Space Station

* Blue palette
* Futuristic pixel-art appearance

Themes affect:

* Colors
* Background
* UI accents

Themes do NOT affect gameplay.

---

# Visual Design

Overall visual style:

Retro 2D pixel-art game.

Inspiration:

* Stardew Valley
* Terraria
* Pokemon GBA
* Retro arcade games

Requirements:

* Pixel typography
* Strong visual hierarchy
* Consistent color themes
* Clear contrast
* Good spacing
* Responsive layout

---

# Gestalt Principles To Support

The UI should naturally demonstrate:

## Similarity

Buttons share shape and styling.

## Proximity

Buttons grouped together form a game board.

## Figure-Ground

Active buttons stand out from the background.

## Continuity

Layouts guide the user's eyes through the interface.

## Visual Hierarchy

Most important information receives greatest emphasis.

Examples:

* Current level
* Lives
* Active sequence

---

# Persona 1

## Emma Chen

Competitive university student.

Characteristics:

* Competitive
* Ambitious
* Analytical

Technology:

* High technology proficiency

Domain:

* Enjoys memory games and challenges

Goal:

Reach the highest level possible and beat previous scores.

Associated Storyboard:

Dungeon Theme

Characteristics:

* Leaderboards
* Scores
* Competitive feedback
* High-energy visuals

---

# Persona 2

## David Wilson

Older adult seeking memory practice.

Characteristics:

* Patient
* Calm
* Persistent

Technology:

* Moderate technology proficiency

Domain:

* Interested in memory improvement

Goal:

Practice memory in a relaxing environment.

Associated Storyboard:

Forest Adventure Theme

Characteristics:

* Encouraging messaging
* Progress tracking
* Calm visuals
* No competitive pressure

---

# Final Prototype Direction

The final implemented application should primarily follow the Emma storyboard because it provides stronger visual impact and portfolio value.

However, accessibility and clarity improvements from David's storyboard should also be incorporated.

The final result should feel like:

Competitive Retro Game
+
Accessible User Experience

---

# Results Screen Requirements

Display:

* Highest Level Reached
* Longest Sequence Remembered
* Accuracy Percentage
* Difficulty Played
* Theme Used

Buttons:

* Play Again
* Return to Menu

Leaderboard may be included for Dungeon Theme.

---

# Planned React Structure

src/

components/

* SetupScreen.jsx
* GameScreen.jsx
* ResultsScreen.jsx
* MemoryButton.jsx
* LivesDisplay.jsx
* LevelDisplay.jsx

assets/

* themes
* pixel backgrounds
* icons

storyboards/

* emma/
* david/

App.jsx

---

# Development Priorities

1. Setup Screen
2. Difficulty Selection
3. Theme Selection
4. Game Board Rendering
5. Sequence Generation Logic
6. Sequence Playback Animation
7. User Input Validation
8. Lives System
9. Level Progression
10. Results Screen
11. Visual Polish
12. Portfolio Integration

---

# Important Notes For Implementation

* Build the game from scratch in React.
* Prioritize clean component architecture.
* Use React hooks and state management.
* Make layouts responsive.
* Ensure buttons are accessible.
* Keep the game playable without requiring external services.
* Avoid over-engineering.
* Focus on delivering a polished, complete assignment prototype.
