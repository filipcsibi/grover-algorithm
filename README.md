# Grover's Algorithm Visualizer

An interactive web application that demonstrates the power of Grover's quantum search algorithm compared to classical search methods.

## Features

- **Interactive Treasure Hunt**: Choose the number of boxes (2-16) and watch the algorithms find the treasure
- **Classical Search Visualization**: See how traditional sequential search works
- **Grover's Algorithm Visualization**: Experience quantum superposition and amplitude amplification
- **Real-time Probability Charts**: Watch how probabilities evolve through each iteration
- **Beautiful Animations**: Smooth, engaging animations powered by Framer Motion

## Getting Started

### Prerequisites

- Node.js (v18 or higher)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## How to Use

1. **Choose Number of Boxes**: Use the slider to select between 2-16 boxes (even numbers only)
2. **Start the Hunt**: Click "Start the Hunt!" to begin
3. **Choose Search Method**:
   - **Classical Search**: Watch boxes being checked sequentially
   - **Grover's Algorithm**: See quantum search in action with real-time probability visualization

### API Integration

The application connects to two backend endpoints:

- **Grover's Algorithm**: `https://api-quantum.onrender.com/search`
- **Classical Search**: `https://api-quantum.onrender.com/search/classical`

Both APIs accept POST requests with:
```json
{
  "list_size_N": 16,
  "target_number": 7
}
```

The quantum endpoint returns probability evolution data for visualization, while the classical endpoint returns the number of iterations needed to find the target.

## Tech Stack

- **Next.js 16** - React framework
- **Tailwind CSS 4** - Styling
- **Framer Motion** - Animations
- **Recharts** - Probability visualizations
- **TypeScript** - Type safety

## How Grover's Algorithm Works

Grover's algorithm provides a quadratic speedup for unstructured search problems:

- **Classical Search**: O(N) - checks boxes one by one
- **Grover's Algorithm**: O(√N) - uses quantum superposition and amplitude amplification

For 16 boxes:
- Classical: ~8 checks on average
- Grover's: ~3 iterations

That's a **2.7x speedup**!

## Building for Production

```bash
npm run build
npm start
```

## Hackathon Tips

- The APIs are already integrated and working - just run the app!
- Test with different numbers of boxes to show the speedup (try 4, 8, and 16)
- During your demo, explain:
  - **Quantum Superposition**: All boxes are checked simultaneously
  - **Amplitude Amplification**: Each iteration increases the probability of the target
  - The probability chart evolution is the most impressive visual!
- Point out the speedup calculation at the end of Grover's search
- The color coding in charts helps: Yellow = actual target, Green = highest probability

Good luck at your hackathon!
