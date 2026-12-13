# AlgoVisual – Interactive Algorithm Visualizer

**Understand algorithms. Visualize logic. Learn by doing.**

AlgoVisual is an interactive algorithm visualization platform built to make learning Data Structures and Algorithms (DSA) easier, more intuitive, and engaging.

Instead of relying only on theoretical explanations, AlgoVisual allows users to watch algorithms execute step by step through interactive animations. Users can observe how elements are compared, swapped, arranged, and searched while controlling the execution themselves.

The goal is simple: make complex algorithmic concepts easier to understand through visual learning.

---

## Features

- **7 Interactive Algorithms** – Explore five sorting algorithms and two searching algorithms.
- **Step-by-Step Visualization** – Watch how algorithms process data.
- **Playback Controls** – Play, pause, move forward, and move backward through execution.
- **Animation Speed Control** – Adjust the visualization speed.
- **Random Array Generation** – Generate new datasets to experiment with.
- **Custom Search Input** – Choose the target value for searching algorithms.
- **Visual Highlights** – Identify comparisons, swaps, pivots, minimum values, keys, and search results.
- **Algorithm Explanations** – Follow the logic behind each execution step.
- **Responsive Interface** – Explore algorithms through an interactive web interface.

---

## Implemented Algorithms

### 1. Sorting Algorithms

Sorting algorithms arrange elements in a particular order.

| Algorithm | Best Case | Average Case | Worst Case |
|---|---:|---:|---:|
| Bubble Sort | O(n) | O(n²) | O(n²) |
| Selection Sort | O(n²) | O(n²) | O(n²) |
| Insertion Sort | O(n) | O(n²) | O(n²) |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) |
| Quick Sort | O(n log n) | O(n log n) | O(n²) |

### 2. Searching Algorithms

Searching algorithms locate a particular element within a dataset.

| Algorithm | Best Case | Average Case | Worst Case |
|---|---:|---:|---:|
| Linear Search | O(1) | O(n) | O(n) |
| Binary Search | O(1) | O(log n) | O(log n) |

*Note: Binary Search requires sorted input.*

---

## Technology Stack

- **JavaScript** – Algorithm implementation and visualization logic.
- **React.js** – Frontend development and state management.
- **HTML5** – Application structure.
- **CSS3** – Styling, layouts, and animations.
- **Vite** – Development server and build tooling.
- **Git & GitHub** – Version control and project management.

---

## How It Works

1. Select an algorithm from the algorithm library.
2. Generate an array or provide a search target.
3. The algorithm processes the input and generates execution steps.
4. React displays the current execution state visually.
5. Use playback controls to move through the algorithm.
6. Observe comparisons, swaps, and other important operations.
7. Read the explanations to understand the algorithm's logic.

---

## Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/MahiBhawsar/AlgoVisual.git
```

**2. Navigate to the project directory**

```bash
cd AlgoVisual
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

---

## Future Enhancements

The following features are potential additions for future versions:

- Heap Sort and additional sorting algorithms.
- Advanced data structure visualizations.
- Graph traversal algorithms (BFS and DFS).
- Pathfinding algorithms (Dijkstra and A*).
- Side-by-side algorithm comparison.
- Step-by-step pseudocode highlighting.
- Custom graph and dataset creation.
- Detailed algorithm complexity information.
- Additional visualization and learning tools.

---

## Project Structure

```text
AlgoVisual/
│
├── public/
│   └── assets/
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

*The structure may evolve as the project grows.*

---

## Learning Outcomes

Building AlgoVisual helped explore:

- Algorithm implementation using JavaScript.
- Sorting and searching techniques.
- React components and state management.
- Interactive animations and visualization.
- Step-based algorithm execution.
- Time complexity and algorithm analysis.
- Git and GitHub version control.

---

## Contributing

Suggestions, feedback, and contributions are welcome.

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit with a meaningful message.
5. Open a Pull Request.

---

## Author

Developed as a learning and development project by **Mahi Bhawsar**.

**GitHub:** [MahiBhawsar](https://github.com/MahiBhawsar)
Live Demo: https://algovisual-tau.vercel.app/
**Repository:** [AlgoVisual](https://github.com/MahiBhawsar/AlgoVisual)

---

**AlgoVisual – Understand the logic behind every algorithm.**
