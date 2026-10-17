#  <img src="https://slackmojis.com/emojis/708-rubiks_cube/download" width="25"/> CubeX

### Scrambled In. Solved Out.

**Recreate your cube. Let the algorithm solve it.**

A scrambled Rubik's Cube. A solving algorithm. A 3D visualization that brings every move to life.

CubeX is an interactive 3D Rubik's Cube solver designed to make the solving process visual, interactive and easier to follow. Recreate a physical cube, validate its configuration, generate a solution and watch the cube transform from scrambled to solved through step-by-step animations.

Instead of simply displaying a sequence of moves like `R U R' U'`, CubeX lets you see those moves happen in an interactive 3D environment.

**The goal is simple: don't just show the solution. Visualize it.**

### [Explore CubeX — Live Demo](https://cube-x-brown.vercel.app/)

---

## Features

### Interactive 3D Cube

- Interactive 3×3 Rubik's Cube visualization
- Smooth camera rotation and zoom
- Animated layer rotations
- Camera reset functionality

### Manual Cube Configuration

Recreate your physical Rubik's Cube directly in the browser.

- Select individual cube faces
- Paint stickers using six standard cube colors
- Edit individual sticker colors
- Clear or reset the configuration
- See configuration changes reflected in the 3D cube

### Cube Configuration Validation

Not every arrangement of colored stickers represents a physically solvable Rubik's Cube.

CubeX validates cube configurations before solving, helping identify invalid arrangements and preventing the solver from processing impossible states.

### Automatic Solving

Once a configuration passes validation, the solving engine generates a sequence of moves to solve the cube.

The resulting move sequence is connected to the 3D visualization, allowing the solution to be followed visually rather than interpreted from notation alone.

### Step-by-Step Solution Playback

Follow the solution at your own pace.

- Play and pause playback
- Move forward and backward through the solution
- Adjust animation speed
- Restart the solution
- Navigate through the move timeline
- Highlight the current move
- Track solution progress

Watch the entire solution automatically or inspect individual moves to understand how the cube changes at each step.

---

## How It Works

CubeX brings cube configuration, validation, solving and 3D visualization together in one workflow.

**01 — Configure**

Recreate your scrambled physical cube by selecting each face and entering its sticker colors.

**02 — Validate**

Check whether the entered configuration represents a valid cube state.

**03 — Solve**

Pass the validated state to the solving engine to generate a solution sequence.

**04 — Visualize**

Watch the cube execute the solution through animated layer rotations.

**05 — Navigate**

Pause, replay or step through individual moves to inspect the solving process.

---

## Technical Overview

CubeX combines application state management, cube-solving logic and 3D rendering to create a synchronized interactive experience.

The main components are:

- **Cube State Management:** Tracks the cube configuration and application state.

- **Configuration Validation:** Checks whether the entered cube state is suitable for solving.

- **Solving Engine:** Generates the sequence of moves needed to solve a valid configuration.

- **3D Rendering:** Represents the cube and its individual pieces in a 3D environment.

- **Animation and Playback:** Executes the generated moves visually while managing playback controls.

### The Core Challenge: Keeping Logic and Visualization in Sync

A Rubik's Cube is more than a collection of colored stickers. Every rotation changes the positions and orientations of multiple pieces.

The underlying cube state and the rendered 3D cube must remain consistent throughout the solving process.

This makes CubeX an exploration of:

- 3D transformations and layer rotations
- State management and synchronization
- Cube configuration validation
- Algorithm integration
- Animation sequencing and playback control

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| React | Component-based user interface |
| TypeScript | Type safety and application logic |
| Three.js | 3D rendering |
| React Three Fiber | Three.js integration with React |
| React Three Drei | 3D helpers and camera controls |
| Tailwind CSS | Responsive styling |
| Zustand | Application and cube state management |
| React Router | Client-side navigation |
| cubing.js | Cube representation and solving algorithms |
| Lucide React | Interface icons |
| Vite | Development server and build tooling |

---

## Screenshots

### Homepage

![CubeX Homepage](./screenshots/homepage.png)

### Cube Workspace

![CubeX Workspace](./screenshots/workspace.png)

### Solution Playback

![CubeX Solution Playback](./screenshots/solver.png)

---

## Getting Started

Run CubeX locally to explore the application.

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/offbyone-dev/CubeX.git
```

### 2. Navigate to the project directory

```bash
cd CubeX
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Create a production build

```bash
npm run build
```

---

## Project Structure

```text
CubeX/
├── public/
│   └── assets/
│       └── search-worker-entry.js
│
├── screenshots/
│   ├── homepage.png
│   ├── workspace.png
│   └── solver.png
│
├── src/
│   ├── components/
│   │   ├── cube/
│   │   ├── layout/
│   │   ├── solve/
│   │   ├── ui/
│   │   └── workspace/
│   │
│   ├── engine/
│   ├── pages/
│   ├── store/
│   ├── App.tsx
│   └── main.tsx
│
├── package.json
├── vite.config.ts
└── README.md
```

The project separates the interface, cube-related logic, state management and solving functionality into dedicated areas to keep the codebase maintainable.

---

## Live Demo

CubeX is deployed on Vercel and available to explore.

** [Launch CubeX](https://cube-x-brown.vercel.app/)**

Explore the interactive 3D cube, recreate a scrambled configuration, generate a solution and follow the solving process through animated playback.

---

Built by [offbyone-dev](https://github.com/offbyone-dev).

*Scrambled In. Solved Out.*
